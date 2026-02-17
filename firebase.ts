import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCyftNlG8-0DAjcP1U50nTA1P_52IuNYBA",
  authDomain: "verifa-8094b.firebaseapp.com",
  projectId: "verifa-8094b",
  storageBucket: "verifa-8094b.firebasestorage.app",
  messagingSenderId: "644685181968",
  appId: "1:644685181968:web:45541c7ab7377c4c984695",
  measurementId: "G-CWXHCWYJZH"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
