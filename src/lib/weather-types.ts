
// A simplified type definition for NWS API alerts to keep it manageable.
// Full spec: https://www.weather.gov/documentation/services-web-api#/default/get_alerts_active

export interface NWSAlert {
    id: string;
    type: "Feature";
    geometry: any; // Can be Polygon, etc.
    properties: NWSAlertProperties;
}

export interface NWSAlertProperties {
    "@id": string;
    "@type": "wx:Alert";
    id: string;
    areaDesc: string;
    geocode: any;
    affectedZones: string[];
    references: any[];
    sent: string; // ISO 8601
    effective: string; // ISO 8601
    onset: string | null; // ISO 8601
    expires: string; // ISO 8601
    ends: string | null; // ISO 8601
    status: "Actual" | "Exercise" | "System" | "Test" | "Draft";
    messageType: "Alert" | "Update" | "Cancel";
    category: "Met" | "Geo" | "Safety" | "Security" | "Rescue" | "Fire" | "Health" | "Env" | "Transport" | "Infra" | "CBRNE" | "Other";
    severity: "Extreme" | "Severe" | "Moderate" | "Minor" | "Unknown";
    certainty: "Observed" | "Likely" | "Possible" | "Unlikely" | "Unknown";
    urgency: "Immediate" | "Expected" | "Future" | "Past" | "Unknown";
    event: string; // e.g., "Tornado Warning"
    sender: string;
    senderName: string;
    headline: string | null;
    description: string;
    instruction: string | null;
    response: "Shelter" | "Evacuate" | "Prepare" | "Execute" | "Monitor" | "Assess" | "AllClear" | "None";
    parameters: {
        [key: string]: any;
    };
}
