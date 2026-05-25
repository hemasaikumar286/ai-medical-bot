

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBvrF-Kajlg6GGa3JAd7dxCtKgTUUfzAws",
  authDomain: "lh286-98029.firebaseapp.com",
  projectId: "lh286-98029",
  storageBucket: "lh286-98029.firebasestorage.app",
  messagingSenderId: "788112227000",
  appId: "1:788112227000:web:e143d687a3fce46519924d",
  measurementId: "G-JN1D6ZRJ4F"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);