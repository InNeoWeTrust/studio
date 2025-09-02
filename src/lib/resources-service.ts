
import { 
    getFirestore, 
    collection, 
    getDocs,
    query,
    orderBy
} from "firebase/firestore";
import type { Resource } from './resources-data';

// For now, this service will return mock data.
// In a real application, you would replace this with Firestore queries.
import { MOCK_RESOURCES } from './resources-data';


/**
 * Fetches all resources from the 'resources' collection.
 * @returns An array of resource objects.
 */
export async function getAllResources(): Promise<Resource[]> {
    const db = getFirestore();
    const resourcesCollection = collection(db, "resources");
    const q = query(resourcesCollection, orderBy("name"));
    
    try {
        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) {
            console.warn("No resources found in Firestore. Returning mock data as a fallback.");
            return MOCK_RESOURCES;
        }
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Resource));
    } catch (error) {
        console.error("Error fetching resources: ", error);
        // Return mock data as a fallback if there's an error
        return MOCK_RESOURCES;
    }

    // Returning mock data for now
    // return Promise.resolve(MOCK_RESOURCES);
}
