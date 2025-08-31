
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

// Define the official Voz group as a constant
export const VOZ_OFFICIAL_GROUP: Group = {
    id: "voz_official",
    name: "Voz Official Community",
    category: "Official",
    description: "The official Voz community group where members receive updates, safety alerts, feature announcements, and opportunities to connect directly with the Voz team.",
    location: { city: "Global" },
    privacy: "public",
    imageUrl: "https://picsum.photos/seed/voz/600/400",
    createdBy: "voz_admin_001",
    createdAt: new Date() as any, // Safe for client-side as it's not displayed directly
    members: ['voz_admin_001'],
    admins: ["voz_admin_001"],
    trustBadges: ["verified"],
    chatEnabled: true,
};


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
        const groups = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Group));
        // Prepend the official group to the list
        return [VOZ_OFFICIAL_GROUP, ...groups.filter(g => g.id !== VOZ_OFFICIAL_GROUP.id)];
    } catch (error) {
        console.error("Error fetching groups: ", error);
        // Fallback to only the official group on error
        return [VOZ_OFFICIAL_GROUP];
    }
}

/**
 * Fetches a single group by its ID.
 * @param groupId The ID of the group to fetch.
 * @returns The group object or null if not found.
 */
export async function getGroupById(groupId: string): Promise<Group | null> {
    // Handle the official group as a special case
    if (groupId === VOZ_OFFICIAL_GROUP.id) {
        return VOZ_OFFICIAL_GROUP;
    }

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
