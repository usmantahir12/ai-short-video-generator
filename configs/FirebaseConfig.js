// FirebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_KEY,
  authDomain: "short-ai-video-generator-67478.firebaseapp.com",
  projectId: "short-ai-video-generator-67478",
  storageBucket: "gs://short-ai-video-generator-67478.firebasestorage.app", // Ensure this is correct
  messagingSenderId: "677831311835",
  appId: "1:677831311835:web:9d4b1817634303403467fe",
  measurementId: "G-BZR1FECCFH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const storage = getStorage(app);
