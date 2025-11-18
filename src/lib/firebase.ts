import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBHxYYNEDVIGyMPvcoHnaCO6TpMoMlrjjA",
  authDomain: "socks-b72e8.firebaseapp.com",
  projectId: "socks-b72e8",
  storageBucket: "socks-b72e8.firebasestorage.app",
  messagingSenderId: "534004157778",
  appId: "1:534004157778:web:5ea690ff6f6b52f2817e8b",
  measurementId: "G-J13BD5NEBZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);

export default app;