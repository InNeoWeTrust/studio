
import { 
    getFirestore, 
    collection, 
    addDoc,
    serverTimestamp,
    Timestamp,
} from "firebase/firestore";
import type { AlertCategory } from "./data";

export interface Report {
    id: string;
    userId: string;
    type: AlertCategory;
    description: string;
    location: {
        lat: number;
        lng: number;
        address: string;
    };
    timestamp: Timestamp;
    status: 'pending' | 'verified' | 'rejected';
}

/**
 * Creates a new incident report in Firestore.
 * @param reportData The report data, without id, timestamp, or status.
 * @returns The ID of the newly created report, or null on error.
 */
export async function createReport(
    reportData: Omit<Report, 'id' | 'timestamp' | 'status'>
): Promise<string | null> {
    try {
        const db = getFirestore();
        const reportsCollection = collection(db, "reports");
        const docRef = await addDoc(reportsCollection, {
            ...reportData,
            status: 'pending',
            timestamp: serverTimestamp(),
        });
        return docRef.id;
    } catch (error) {
        console.error("Error creating report: ", error);
        return null;
    }
}
