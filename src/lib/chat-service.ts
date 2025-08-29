
import { 
    getFirestore, 
    collection, 
    query, 
    where, 
    getDocs, 
    addDoc, 
    doc, 
    updateDoc, 
    arrayUnion,
    serverTimestamp,
    Timestamp,
    orderBy,
    limit
} from "firebase/firestore";
import { getAuth } from "./firebase";

export interface Message {
    role: "user" | "model";
    content: string;
    timestamp?: Timestamp;
}

export interface Conversation {
    id: string;
    userId: string;
    messages: Message[];
    status: 'open' | 'closed' | 'escalated';
    createdAt: Timestamp;
    lastUpdatedAt: Timestamp;
}


/**
 * Gets the most recent 'open' conversation for a user, or creates a new one if none exists.
 * @param userId The user's UID.
 * @returns The conversation object or null if an error occurs.
 */
export async function getOrCreateConversation(userId: string): Promise<(Conversation & { id: string }) | null> {
    const db = getFirestore();
    const conversationsCollection = collection(db, "conversations");
    const q = query(
        conversationsCollection, 
        where("userId", "==", userId), 
        where("status", "==", "open"),
        orderBy("createdAt", "desc"),
        limit(1)
    );

    try {
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            const docSnap = querySnapshot.docs[0];
            return { id: docSnap.id, ...docSnap.data() } as Conversation & { id: string };
        } else {
            // Create a new conversation
            const newConversationData = {
                userId,
                messages: [],
                status: 'open',
                createdAt: serverTimestamp(),
                lastUpdatedAt: serverTimestamp(),
            };
            const docRef = await addDoc(conversationsCollection, newConversationData);
            const newDocSnap = await getDocs(query(collection(db, "conversations"), where('__name__', '==', docRef.id)));
             if (newDocSnap.empty) {
                // This case should ideally not happen if the document was just created.
                // We'll refetch the data from the docRef to be safe.
                const newDoc = await getDocs(query(conversationsCollection, where('__name__', '==', docRef.id)));
                return { id: docRef.id, ...newDoc.docs[0].data() } as Conversation & { id: string };
             }
            return { id: docRef.id, ...newDocSnap.docs[0].data() } as Conversation & { id: string };
        }
    } catch (error) {
        console.error("Error getting or creating conversation: ", error);
        return null;
    }
}

/**
 * Adds a message to a specific conversation.
 * @param conversationId The ID of the conversation document.
 * @param message The message object to add.
 * @returns A boolean indicating success or failure.
 */
export async function addMessageToConversation(conversationId: string, message: Message): Promise<boolean> {
    const db = getFirestore();
    const conversationRef = doc(db, "conversations", conversationId);
    
    try {
        await updateDoc(conversationRef, {
            messages: arrayUnion({ ...message, timestamp: serverTimestamp() }),
            lastUpdatedAt: serverTimestamp()
        });
        return true;
    } catch (error) {
        console.error("Error adding message to conversation: ", error);
        return false;
    }
}
