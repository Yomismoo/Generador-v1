import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  User 
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where,
  deleteDoc,
  doc,
  setDoc,
  updateDoc
} from 'firebase/firestore';

// Complete Configuration from firebase-applet-config.json
const firebaseConfig = {
  apiKey: "AIzaSyD-nOUmeNL3o8SJ0sl8XBgzQHY0qYgH5hE",
  authDomain: "keen-firefly-pdpgw.firebaseapp.com",
  projectId: "keen-firefly-pdpgw",
  storageBucket: "keen-firefly-pdpgw.firebasestorage.app",
  messagingSenderId: "415221905237",
  appId: "1:415221905237:web:0e619892341a8b653161dc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const db = getFirestore(app);

// Authentication helper
export const loginWithGoogle = async (): Promise<User | null> => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Error signing in with Google: ", error);
    return null;
  }
};

export const logoutUser = async (): Promise<void> => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error signing out: ", error);
  }
};

export { collection, addDoc, getDocs, query, where, deleteDoc, doc, setDoc, updateDoc };
