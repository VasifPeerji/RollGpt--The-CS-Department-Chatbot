import json
import os
import torch
import random
import re
import pickle
from flask import Flask, request, jsonify
from sentence_transformers import SentenceTransformer
from sentence_transformers.util import cos_sim
from rapidfuzz import process, fuzz
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173"])

# === Load intents ===
with open("refactored_intents_with_slots.json", "r", encoding="utf-8") as file:
    intents_data = json.load(file)

# === Load Synonym Mappings ===
with open("synonym_mapping.json", "r", encoding="utf-8") as f:
    synonym_map = json.load(f)

# === Course Slot Dictionary ===
course_slot_map = {
    "mca": "Master of Computer Applications",
    "pgdcsa": "Post Graduate Diploma in CS & Applications",
    "aiml": "M.Sc. Artificial Intelligence and Machine Learning",
    "msc(cs)": "Integrated M.Sc. in Computer Science",
    "m.tech(wt)": "M.Tech Web Technology",
    "m.tech(n&c)": "M.Tech Networking & Communication"
}

all_patterns = []
all_tags = []
tag_to_responses = {}
tag_to_context_set = {}
tag_to_context_filter = {}
tag_to_patterns = {}

for intent in intents_data['intents']:
    tag = intent['tag']
    responses = intent.get('responses', [])
    context_set = intent.get('context_set', "")
    context_filter = intent.get('context_filter', "")
    patterns = intent.get('patterns', [])

    tag_to_responses[tag] = responses
    tag_to_context_set[tag] = context_set
    tag_to_context_filter[tag] = context_filter
    tag_to_patterns[tag] = patterns

    for pattern in patterns:
        all_patterns.append(pattern)
        all_tags.append(tag)

# === Stop words ===
stop_words = {
    "the", "a", "an", "and", "or", "in", "on", "at", "of", "for", "to", "from",
    "with", "about", "as", "is", "are", "was", "were", "be", "been", "being",
    "there", "their", "then", "than", "by", "into", "this", "that", "those", "these",
    "what", "who", "which", "when", "where", "why", "how", "can", "could", "will", "would",
}

def build_vocab_spellcheck(patterns):
    vocab = set()
    for pattern in patterns:
        vocab.update(re.findall(r'\b\w+\b', pattern.lower()))
    return vocab

spellcheck_vocab = list(build_vocab_spellcheck(all_patterns).union(stop_words))

# === Spelling Correction ===
def correct_spelling(text, vocabulary, threshold=90):
    words = text.split()
    corrected = []
    for word in words:
        lower_word = word.lower()
        if lower_word in stop_words or lower_word in vocabulary:
            corrected.append(word)
        else:
            match, score, _ = process.extractOne(lower_word, vocabulary, scorer=fuzz.ratio)
            corrected.append(match if score >= threshold else word)
    return ' '.join(corrected)

# === Normalize Query ===
def normalize_query(text):
    text = text.lower().strip()
    for short, full in synonym_map.items():
        text = re.sub(rf'\b{re.escape(short)}\b', full, text)
    return correct_spelling(text, spellcheck_vocab)

# === Extract Course Slot ===
def extract_course_name(text):
    normalized = text.lower()
    for course_key in course_slot_map:
        if course_key in normalized:
            return course_key, course_slot_map[course_key]
    return None, None

# === Embeddings ===
embedding_file = "pattern_embeddings.pt"
tags_file = "all_tags.pkl"
patterns_file = "all_patterns.pkl"

model = SentenceTransformer('all-mpnet-base-v2')

if os.path.exists(embedding_file) and os.path.exists(tags_file) and os.path.exists(patterns_file):
    pattern_embeddings = torch.load(embedding_file)
    with open(tags_file, "rb") as f: all_tags = pickle.load(f)
    with open(patterns_file, "rb") as f: all_patterns = pickle.load(f)
else:
    pattern_embeddings = model.encode(all_patterns, convert_to_tensor=True)
    torch.save(pattern_embeddings, embedding_file)
    with open(tags_file, "wb") as f: pickle.dump(all_tags, f)
    with open(patterns_file, "wb") as f: pickle.dump(all_patterns, f)

print(f"Loaded {len(all_patterns)} patterns and {len(set(all_tags))} tags.")

# === Tag-level Average Embeddings ===
tag_embeddings_file = "tag_embeddings.pt"

if os.path.exists(tag_embeddings_file):
    print("Loading tag-level embeddings from file...")
    tag_embeddings = torch.load(tag_embeddings_file)
else:
    print("Computing tag-level embeddings...")
    tag_embeddings = {}
    for tag, patterns in tag_to_patterns.items():
        embeddings = model.encode(patterns, convert_to_tensor=True)
        tag_embeddings[tag] = torch.mean(embeddings, dim=0)
    torch.save(tag_embeddings, tag_embeddings_file)
    print("Saved tag-level embeddings to file.")

# === Keyword Extractor ===
def extract_keywords(text):
    words = re.findall(r'\b[a-z]{3,}\b', text.lower())
    return set(w for w in words if w not in stop_words)

# === Intent Matcher ===
def get_intent(user_input, threshold=0.45, suggestion_threshold=0.35):
    print(f"\nUser input: {user_input}")
    normalized = normalize_query(user_input)
    print(f"Normalized input: {normalized}")

    course_key, course_full = extract_course_name(normalized)

    user_embedding = model.encode(normalized, convert_to_tensor=True)
    similarities = cos_sim(user_embedding, pattern_embeddings)[0]

    best_score = -1
    best_match_idx = -1
    user_keywords = extract_keywords(normalized)

    for idx, pattern_sim in enumerate(similarities):
        tag = all_tags[idx]
        pattern = all_patterns[idx]
        pattern_keywords = extract_keywords(pattern)
        overlap = len(user_keywords & pattern_keywords)
        total_keywords = len(user_keywords | pattern_keywords) + 1e-5
        keyword_score = overlap / total_keywords
        combined_score = 0.85 * pattern_sim.item() + 0.15 * keyword_score

        if combined_score > best_score:
            best_score = combined_score
            best_match_idx = idx

    predicted_tag = all_tags[best_match_idx]
    print(f"Best score: {best_score}")
    print(f"Predicted tag: {predicted_tag}")

    if best_score >= threshold:
        responses = tag_to_responses.get(predicted_tag, ["I'm not sure how to respond to that."])
        if predicted_tag in {"eligibility_info", "seat_info", "duration_info"} and course_full:
            return predicted_tag, f"{predicted_tag.replace('_', ' ').capitalize()} for {course_full}.", best_score
        else:
            return predicted_tag, random.choice(responses), best_score

    suggestions = []
    user_tag_embedding = model.encode(normalized, convert_to_tensor=True)
    for tag, tag_emb in tag_embeddings.items():
        score = cos_sim(user_tag_embedding, tag_emb).item()
        if score > suggestion_threshold:
            suggestions.append((tag, score))

    suggestions = sorted(suggestions, key=lambda x: x[1], reverse=True)[:3]
    if suggestions:
        suggestion_text = ", ".join([tag for tag, _ in suggestions])
        return None, f"Sorry, I couldn't understand that. Did you mean: {suggestion_text}?", best_score
    else:
        return None, "Sorry, I could not understand that.", best_score

# === Flask Route ===
@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    user_input = data.get("message", "")
    if not user_input:
        return jsonify({"response": "Please provide a message."}), 400

    tag, response, score = get_intent(user_input)
    return jsonify({
        "tag": tag,
        "response": response,
        "confidence": round(score, 3)
    })

# === Run Server ===
if __name__ == "__main__":
    app.run(debug=True)
