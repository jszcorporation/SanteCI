import { initializeApp } from "firebase/app";

import {
  getAuth,
} from "firebase/auth";

import {
  getFirestore,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey:
    "AIzaSyAqON8Ip9IXkva3yC4lNZYlEqPCWj5mK2w",

  authDomain:
    "santeci-3729f.firebaseapp.com",

  projectId:
    "santeci-3729f",

  storageBucket:
    "santeci-3729f.firebasestorage.app",

  messagingSenderId:
    "1086147205445",

  appId:
    "1:1086147205445:web:d929a174eed86ced37062c",
};

const app =
  initializeApp(firebaseConfig);

export const auth =
  getAuth(app);

export const db =
  getFirestore(app);