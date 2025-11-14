import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import firebaseConfig from "./firebase-client-config.json";

const app = initializeApp(firebaseConfig, "client-app");
const auth = getAuth(app);
const firestore = getFirestore(app);

export { auth, firestore };
