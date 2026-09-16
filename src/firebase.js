// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBf875KGzQcR3y_6J8lbohw8M9SiR31Ajw",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "sasa-portoflio.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "sasa-portoflio",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "sasa-portoflio.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "520623653806",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:520623653806:web:3cb426d111548fe071be3f",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-S76QSWRJ1R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);
const analyticsReady = isSupported()
  .then((supported) => (supported ? getAnalytics(app) : null))
  .catch((error) => {
    console.warn('Firebase Analytics is unavailable in this browser:', error);
    return null;
  });

export { app, analyticsReady, db, auth, storage };
