// ====================== FIREBASE CONFIG ======================
// Sakib & Muskan Wedding Project

const firebaseConfig = {
  apiKey: "AIzaSyBF4CYQ-a6Hm0dujyYd1MGVmTk0mUAtVNE",
  authDomain: "sakibwedsmuskan.firebaseapp.com",
  projectId: "sakibwedsmuskan",
  storageBucket: "sakibwedsmuskan.firebasestorage.app",
  messagingSenderId: "576677287627",
  appId: "1:576677287627:web:1491378275c7b7e15f2d4e",
  measurementId: "G-BN3M9Y9MV9"
};

// Firebase SDK initialize (modular v9+)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, query, orderBy, where, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getStorage, ref, uploadBytesResumable, getDownloadURL, deleteObject } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export {
  auth, db, storage,
  signInWithEmailAndPassword, signOut, onAuthStateChanged,
  collection, addDoc, getDocs, deleteDoc, doc, query, orderBy, where, serverTimestamp,
  ref, uploadBytesResumable, getDownloadURL, deleteObject
};
