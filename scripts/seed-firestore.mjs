
// This script is used to seed the Firestore database with initial data.
// To use it, run `npm run seed:firestore` from your terminal.
// Make sure you have your Firebase project configuration in your environment variables.

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import dotenv from 'dotenv';

// Load environment variables from a .env file if it exists
dotenv.config();

// Check for required environment variables
if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    console.error("Error: NEXT_PUBLIC_FIREBASE_PROJECT_ID is not set in your environment variables.");
    process.exit(1);
}

// Use a service account for admin privileges
// Create a service account in your Firebase project settings and download the JSON key.
// It's recommended to set the path to this file in an environment variable.
const serviceAccountPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;

if (!serviceAccountPath) {    
    console.log("---------------------------------------------------------------------");
    console.log("🔥 Service Account Key not found. Using default application credentials.");
    console.log("   This will work in Google Cloud environments (like Cloud Shell).");
    console.log("   For local development, set GOOGLE_APPLICATION_CREDENTIALS in your .env file.");
    console.log("---------------------------------------------------------------------");
    initializeApp({
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    });
} else {
     console.log("---------------------------------------------------------------------");
     console.log("🔥 Initializing Firebase with Service Account...");
     console.log("---------------------------------------------------------------------");
    const serviceAccount = await import(serviceAccountPath, { assert: { type: "json" } });
    initializeApp({
        credential: cert(serviceAccount.default),
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    });
}


const db = getFirestore();

// --- Vocabulary Data ---
const vocabularyData = {
    'foods': { words: [ "apple", "bread", "cheese", "carrot", "chicken", "egg", "fish", "juice", "milk", "rice", "salad", "sandwich", "soup", "water", "yogurt" ] },
    'house-parts': { words: [ "roof", "door", "window", "wall", "floor", "ceiling", "kitchen", "bathroom", "bedroom", "living room", "garden", "garage", "balcony", "stairs" ] },
    'family-members': { words: [ "mother", "father", "sister", "brother", "son", "daughter", "aunt", "uncle", "cousin", "grandmother", "grandfather", "husband", "wife" ] },
    'weather': { words: [ "rain", "sunny", "storm", "cloudy", "windy", "snowy", "foggy", "hot", "cold", "warm", "cool", "humid", "hurricane", "tornado" ] },
    'pets': { words: [ "dog", "cat", "parrot", "hamster", "fish", "turtle", "rabbit", "snake", "lizard", "mouse" ] },
    'drinks': { words: [ "water", "coffee", "tea", "juice", "soda", "milk", "wine", "beer", "lemonade" ] },
    'countries': { words: [ "USA", "Brazil", "Japan", "India", "China", "Germany", "France", "Canada", "Mexico", "Australia", "Egypt", "Russia", "Italy" ] },
    'jobs-occupations': { words: [ "teacher", "doctor", "engineer", "artist", "chef", "police officer", "firefighter", "nurse", "pilot", "driver", "writer", "scientist" ] },
    'school-education': { words: [ "classroom", "exam", "library", "student", "teacher", "homework", "blackboard", "desk", "pencil", "book", "university", "lesson" ] },
    'internet': { words: [ "website", "email", "browser", "password", "username", "download", "upload", "keyboard", "mouse", "screen", "link", "search" ] },
    'law-order': { words: [ "judge", "court", "lawyer", "police", "prison", "crime", "witness", "evidence", "guilty", "innocent" ] },
    'computer-software': { words: [ "program", "database", "cloud", "algorithm", "code", "software", "hardware", "application", "file", "folder", "operating system" ] }
};

async function seedCollection(collectionName, data) {
    console.log(`🌱 Seeding '${collectionName}'...`);
    const collectionRef = db.collection(collectionName);
    const batch = db.batch();

    for (const [docId, docData] of Object.entries(data)) {
        const docRef = collectionRef.doc(docId);
        batch.set(docRef, docData);
    }
    await batch.commit();
    console.log(`✅ '${collectionName}' seeded successfully.`);
}


async function main() {
    console.log("🔥 Starting Firestore seeding process...");
    try {
        await seedCollection('vocabulary', vocabularyData);
        console.log("🎉 All collections have been seeded successfully!");
    } catch (error) {
        console.error("❌ Error during seeding process:", error);
    }
}

main();
