
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getFunctions } from 'firebase/functions';

const firebaseConfig = {
  "projectId": "voz-alerts",
  "appId": "1:466978668454:web:7ace900f6c99ce1db39967",
  "storageBucket": "voz-alerts.firebasestorage.app",
  "apiKey": "AIzaSyDCVZcaV9kWjKBkZqrzcQaXh075vKEpFOk",
  "authDomain": "voz-alerts.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "466978668454"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const functions = getFunctions(app);

export { app, auth, db, storage, functions };
