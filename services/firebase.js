import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCjtdXVAfduJ9ECGy9CIYPi2LAG3vHWWVE",
  authDomain: "next-app-cours.firebaseapp.com",
  projectId: "next-app-cours",
  storageBucket: "next-app-cours.firebasestorage.app",
  messagingSenderId: "115267198571",
  appId: "1:115267198571:web:7f457b042627d6b69d9b2e",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const firestore = getFirestore(app);

export { auth, firestore };
