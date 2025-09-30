// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Firebase configuration using environment variable
const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;

// Debug: Check if API key is loaded
console.log('Firebase API Key loaded:', apiKey ? 'Yes' : 'No');
console.log('API Key value:', apiKey);

if (!apiKey) {
  console.error('VITE_FIREBASE_API_KEY is not defined in environment variables');
  console.error('Please create a .env file with your Firebase API key');
}

const firebaseConfig = {
  apiKey: apiKey || "demo-api-key-placeholder", // Fallback for testing
  authDomain: "expense-tracker-auth.firebaseapp.com", // You can update this domain
  projectId: "expense-tracker-project", // You can update this project ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export default app;
