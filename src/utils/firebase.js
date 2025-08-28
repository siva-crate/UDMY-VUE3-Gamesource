import { initializeApp } from "firebase/app";
import { getFirestore} from 'firebase/firestore'
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBtt6VMFah-Ye-oR1XOVovywxjOJ2jsRR0",
  authDomain: "gamesource-7bb14.firebaseapp.com",
  projectId: "gamesource-7bb14",
  storageBucket: "gamesource-7bb14.firebasestorage.app",
  messagingSenderId: "86524428747",
  appId: "1:86524428747:web:e62a07eb7aa8ad74b8f64e"
};

initializeApp(firebaseConfig);

const DB = getFirestore();
const AUTH = getAuth();

export  {
  DB,
  AUTH
};