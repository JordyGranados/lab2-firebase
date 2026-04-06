import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC7M_OziaqrIMp1AT29y_wASFSB8Y3Cxsw",
  authDomain: "test-88f8f.firebaseapp.com",
  projectId: "test-88f8f",
  storageBucket: "test-88f8f.firebasestorage.app",
  messagingSenderId: "618852913374",
  appId: "1:618852913374:web:3dd61f27ca4f19f3a3f24f"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { db };
