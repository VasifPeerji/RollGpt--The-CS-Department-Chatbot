import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  User,
  Copy,
  Check,
  Mic,
  StopCircle,
  Volume2,
  Image as ImageIcon,
  FileUp,
  Download,
  Loader2,
  Send,
  RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  type: 'text' | 'image' | 'file' | 'audio';
  fileUrl?: string;
  imageUrl?: string;
  audioUrl?: string;
  mode?: string; // Add mode to the message type
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your advanced AI assistant. I can help you with text responses, generate images, handle files, and more. How can I assist you today?",
      isBot: true,
      type: 'text',
      mode: 'generative_ai', // Default mode
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [mode, setMode] = useState('generative_ai'); // Default mode
  const handleModeChange = (event: any) => {
    setMode(event.target.value);
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  // Initialize media recorder
  useEffect(() => {
    if (isRecording) {
      navigator.mediaDevices
        .getUserMedia({ audio: true })
        .then((stream) => {
          const recorder = new MediaRecorder(stream);
          setMediaRecorder(recorder);

          recorder.ondataavailable = (event) => {
            setAudioChunks((prev) => [...prev, event.data]);
          };

          recorder.onstop = () => {
            const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
            const audioUrl = URL.createObjectURL(audioBlob);

            // Add the audio message to the chat
            const userMessage: Message = {
              id: Date.now(),
              text: 'Voice message',
              isBot: false,
              type: 'audio',
              audioUrl,
              mode: 'generative_ai', // Default mode for audio
            };
            setMessages((prev) => [...prev, userMessage]);

            // Reset audio chunks
            setAudioChunks([]);
          };

          recorder.start();
        })
        .catch((error) => {
          toast.error('Error accessing microphone');
          console.error('Error accessing microphone:', error);
        });
    } else {
      if (mediaRecorder) {
        mediaRecorder.stop();
        mediaRecorder.stream.getTracks().forEach((track) => track.stop());
      }
    }
  }, [isRecording]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      isBot: false,
      type: 'text',
      mode, // Include the selected mode
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await fetch('http://localhost:8000/chat/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: input,
          mode, // Send the selected mode to the backend
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch response');
      }

      const data = await response.json();
      const botMessage: Message = {
        id: Date.now() + 1,
        text: data.answer,
        isBot: true,
        type: 'text',
        mode: data.type, // Include the response type from the backend
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: 'Error processing your request',
        isBot: true,
        type: 'text',
        mode: 'generative_ai', // Default mode for errors
      };
      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Text copied to clipboard');
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      toast.info('Voice recording started');
    } else {
      toast.success('Voice recording stopped');
    }
  };

  const toggleSpeak = (text: string) => {
    if (!isSpeaking) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } else {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const formData = new FormData();
      formData.append('file', file);

      const userMessage: Message = {
        id: Date.now(),
        text: `Uploaded file: ${file.name}`,
        isBot: false,
        type: 'file',
        fileUrl: file.name,
        mode: 'pdf_context', // Default mode for file uploads
      };
      setMessages((prev) => [...prev, userMessage]);

      setIsTyping(true);

      try {
        const response = await fetch('http://localhost:8000/upload/', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          throw new Error('Failed to upload file');
        }

        const data = await response.json();
        const botMessage: Message = {
          id: Date.now() + 1,
          text: data.text,
          isBot: true,
          type: 'text',
          mode: 'pdf_context', // Default mode for file responses
        };
        setMessages((prev) => [...prev, botMessage]);
      } catch (error) {
        const botMessage: Message = {
          id: Date.now() + 1,
          text: 'Error processing file',
          isBot: true,
          type: 'text',
          mode: 'pdf_context', // Default mode for errors
        };
        setMessages((prev) => [...prev, botMessage]);
      } finally {
        setIsTyping(false);
      }
    }
  };

  const handleImageGeneration = () => {
    setIsTyping(true);
    // Simulate image generation
    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now(),
        text: 'Generated image based on your request',
        isBot: true,
        type: 'image',
        imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=500&h=500&fit=crop',
        mode: 'generative_ai', // Default mode for image generation
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto bg-card border rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b bg-primary/5 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bot className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-xl font-bold">AI Assistant</h1>
                <p className="text-sm text-muted-foreground">Advanced AI capabilities</p>
              </div>
            </div>
            <select
              value={mode}
              onChange={handleModeChange}
              className="p-2 mr-2 border rounded-lg bg-primary text-primary-foreground"
            >
              <option value="generative_ai">Generative AI</option>
              <option value="pdf_context">PDF Context</option>
              <option value="database_query">Database Query</option>
            </select>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setMessages([messages[0]])}
              className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 p-2"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>

          {/* Chat Area */}
          <ScrollArea className="h-[600px] p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex",
                    message.isBot ? "justify-start" : "justify-end"
                  )}
                >
                  <div className="flex items-start space-x-2 max-w-[80%]">
                    {message.isBot && (
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    <div className="space-y-2">
                      <div
                        className={cn(
                          "rounded-lg p-4",
                          message.isBot
                            ? "bg-muted text-muted-foreground"
                            : "bg-primary text-primary-foreground"
                        )}
                      >
                        {message.type === 'text' && (
                          <div>
                            <p className="text-sm text-gray-500">
                              {message.mode === 'pdf_context'
                                ? 'From the document:'
                                : message.mode === 'database_query'
                                ? 'Database results:'
                                : 'AI-generated response:'}
                            </p>
                            <p>{message.text}</p>
                          </div>
                        )}
                        {message.type === 'image' && (
                          <div className="space-y-2">
                            <p>{message.text}</p>
                            <img
                              src={message.imageUrl}
                              alt="Generated"
                              className="rounded-lg max-w-sm"
                            />
                          </div>
                        )}
                        {message.type === 'file' && (
                          <div className="flex items-center space-x-2">
                            <FileUp className="h-4 w-4" />
                            <span>{message.text}</span>
                          </div>
                        )}
                        {message.type === 'audio' && (
                          <div className="flex items-center space-x-2">
                            <audio controls src={message.audioUrl}>
                              Your browser does not support the audio element.
                            </audio>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 p-2"
                          onClick={() => handleCopy(message.text)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 p-2"
                          onClick={() => toggleSpeak(message.text)}
                        >
                          <Volume2 className="h-4 w-4" />
                        </Button>
                        {message.type === 'file' && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 p-2"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                    {!message.isBot && (
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                        <User className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Loader2 className="h-4 w-4 text-primary animate-spin" />
                    </div>
                    <div className="bg-muted rounded-lg px-4 py-2">
                      Thinking...
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="p-4 border-t bg-card">
            <div className="flex items-center space-x-2 mb-4">
              <Button
                variant="outline"
                size="icon"
                onClick={toggleRecording}
                className={cn(isRecording && "text-red-500")}
              >
                {isRecording ? (
                  <StopCircle className="h-4 w-4" />
                ) : (
                  <Mic className="h-4 w-4 " />
                )}
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 p-2"
                onClick={() => fileInputRef.current?.click()}
              >
                <FileUp className="h-4 w-4" />
              </Button>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileUpload}
              />
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 p-2"
                onClick={handleImageGeneration}
              >
                <ImageIcon className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex space-x-2">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="min-h-[80px]"
                onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
              />
              <Button
                onClick={handleSend}
                className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 p-2 self-end"
                size="icon"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}