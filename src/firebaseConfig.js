// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC7Oqjd1OecLxS7--G0K4zUjsXzaweeo1g",
  authDomain: "rollwala-8ef53.firebaseapp.com",
  projectId: "rollwala-8ef53",
  storageBucket: "rollwala-8ef53.firebasestorage.app",
  messagingSenderId: "856853481940",
  appId: "1:856853481940:web:64270116811ef89dd12e41",
  measurementId: "G-148KHJ8G1N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export { app, auth };