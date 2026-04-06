import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDummyKeyForFirebaseApp123456789",
  authDomain: "empleados-crud-app.firebaseapp.com",
  projectId: "empleados-crud-app",
  storageBucket: "empleados-crud-app.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:dummyAppId123456789"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { db };
