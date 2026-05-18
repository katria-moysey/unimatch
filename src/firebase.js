import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCmaFuZI8iTihvWnJ0Uk6vx4ROqZetPhaQ",
  authDomain: "pitiatko.firebaseapp.com",
  projectId: "pitiatko",
  storageBucket: "pitiatko.firebasestorage.app",
  messagingSenderId: "225537338061",
  appId: "1:225537338061:web:95eff1e5fbeb5684b31784",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
