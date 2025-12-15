// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: "maverick-dresses-101.firebaseapp.com",
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: "maverick-dresses-101.firebasestorage.app",
    messagingSenderId: "778700425164",
    appId: "1:778700425164:web:a56c4945e7cb0401eabf69"
  };

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
