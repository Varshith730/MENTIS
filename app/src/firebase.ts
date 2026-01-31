// src/firebase.ts

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAWkD7kDTx9tsEkGXNm3tSobikWrdfMAvs",
  authDomain: "mentis-fd334.firebaseapp.com",
  projectId: "mentis-fd334",
  storageBucket: "mentis-fd334.firebasestorage.app",
  messagingSenderId: "451151931001",
  appId: "1:451151931001:web:56aa4f743aebe102fc56a8",
};

// ✅ Prevent Firebase from initializing multiple times (Next.js fix)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// ✅ EXPORT THESE (THIS FIXES YOUR ERROR)
export const auth = getAuth(app);
export const db = getFirestore(app);
