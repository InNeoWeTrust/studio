
import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';
import { getFunctions, type Functions } from 'firebase/functions';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;
let functions: Functions | null = null;

function initializeFirebase() {
    if (getApps().length === 0) {
        // Check if all required environment variables are present on the client
        if (
            typeof window !== 'undefined' &&
            firebaseConfig.apiKey &&
            firebaseConfig.authDomain &&
            firebaseConfig.projectId
        ) {
            app = initializeApp(firebaseConfig);
        }
    } else {
        app = getApp();
    }

    if (app) {
        auth = getAuth(app);
        db = getFirestore(app);
        storage = getStorage(app);
        functions = getFunctions(app);
    }
}

// Call initialization
initializeFirebase();

// We export getters to ensure Firebase is initialized before use
function getFirebaseAuth() {
    if (!auth) initializeFirebase();
    if (!auth) throw new Error("Firebase Auth is not initialized.");
    return auth;
}

function getFirebaseDb() {
    if (!db) initializeFirebase();
    if (!db) throw new Error("Firestore is not initialized.");
    return db;
}

function getFirebaseStorage() {
    if (!storage) initializeFirebase();
    if (!storage) throw new Error("Firebase Storage is not initialized.");
    return storage;
}

function getFirebaseFunctions() {
    if (!functions) initializeFirebase();
    if (!functions) throw new Error("Firebase Functions is not initialized.");
    return functions;
}

export {
  app,
  getFirebaseAuth as getAuth,
  getFirebaseDb as getDb,
  getFirebaseStorage as getStorage,
  getFirebaseFunctions as getFunctions
};
