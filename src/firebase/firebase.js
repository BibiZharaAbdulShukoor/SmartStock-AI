import { initializeApp } from "firebase/app";
import {
  getAuth,
  browserSessionPersistence,
  setPersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAE9pQKDHCoMiKkzZzqCSZGDY5cHEDryz4",
  authDomain: "smartstock-ai-f8a1b.firebaseapp.com",
  projectId: "smartstock-ai-f8a1b",
  storageBucket: "smartstock-ai-f8a1b.firebasestorage.app",
  messagingSenderId: "750015496489",
  appId: "1:750015496489:web:f4dba022def84196dff738",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

// Firebase authentication lasts only for the current browser session.
export const authPersistence = setPersistence(auth, browserSessionPersistence);

export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
