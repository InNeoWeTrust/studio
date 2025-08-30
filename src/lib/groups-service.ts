
import { 
    getFirestore, 
    collection, 
    addDoc, 
    getDocs,
    getDoc,
    doc,
    updateDoc,
    arrayUnion,
    serverTimestamp,
    Timestamp,
    query,
    orderBy
} from "firebase/firestore";

// Matches the Firestore structure provided
export interface Group {
    id: string;
    name: string;
    category: string;
    description: string;
    location: {
      city: string;
      radius?: number;
    };
    privacy: "public" | "private" | "invite-only";
    imageUrl?: string;
    createdBy: string; // userId
    createdAt: Timestamp;
    members: string[]; // array of userIds
    admins: string[]; // array of userIds
    trustBadges: string[];
    chatEnabled: boolean;
    bulletinBoard?: {
        postId: string;
        content: string;
        createdBy: string; // userId
        createdAt: Timestamp;
        approved: boolean;
    }[];
}

/**
 * Fetches all groups from the 'groups' collection.
 * @returns An array of group objects.
 */
export async function getAllGroups(): Promise<Group[]> {
    const db = getFirestore();
    const groupsCollection = collection(db, "groups");
    const q = query(groupsCollection, orderBy("createdAt", "desc"));
    
    try {
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Group));
    } catch (error) {
        console.error("Error fetching groups: ", error);
        return [];
    }
}

/**
 * Fetches a single group by its ID.
 * @param groupId The ID of the group to fetch.
 * @returns The group object or null if not found.
 */
export async function getGroupById(groupId: string): Promise<Group | null> {
    const db = getFirestore();
    const groupRef = doc(db, "groups", groupId);
    
    try {
        const docSnap = await getDoc(groupRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Group;
        }
        return null;
    } catch (error) {
        console.error("Error fetching group by ID: ", error);
        return null;
    }
}


/**
 * Creates a new group in Firestore.
 * @param userId The UID of the user creating the group.
 * @param groupData The data for the new group.
 * @returns The ID of the newly created group, or null on error.
 */
export async function createGroup(
    userId: string, 
    groupData: Omit<Group, 'id' | 'createdAt' | 'createdBy' | 'admins' | 'members'>
): Promise<string | null> {
    const db = getFirestore();
    try {
        const docRef = await addDoc(collection(db, "groups"), {
            ...groupData,
            createdBy: userId,
            createdAt: serverTimestamp(),
            admins: [userId],
            members: [userId]
        });
        return docRef.id;
    } catch (error) {
        console.error("Error creating group: ", error);
        return null;
    }
}

/**
 * Adds a user to a group's member list.
 * @param userId The UID of the user joining.
 * @param groupId The ID of the group to join.
 * @returns True if successful, false otherwise.
 */
export async function joinGroup(userId: string, groupId: string): Promise<boolean> {
    const db = getFirestore();
    const groupRef = doc(db, "groups", groupId);
    try {
        await updateDoc(groupRef, {
            members: arrayUnion(userId)
        });
        return true;
    } catch (error) {
        console.error("Error joining group: ", error);
        return false;
    }
}

    