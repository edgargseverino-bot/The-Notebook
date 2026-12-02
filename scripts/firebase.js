// Import Firebase functions
import { initializeApp } from
  "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";

import { getAuth } from
  "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

import { getFirestore } from
  "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDxCPVukV87Ri_6AwAXLjqth4aFBjzBo_E",
  authDomain: "the-notebook-new.firebaseapp.com",
  projectId: "the-notebook-new",
  storageBucket: "the-notebook-new.firebasestorage.app",
  messagingSenderId: "147364927959",
  appId: "1:147364927959:web:c3c2179933077edf221392"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Initialize Firestore
export const db = getFirestore(app);