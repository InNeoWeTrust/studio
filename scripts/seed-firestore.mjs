// This script is used to seed the Firestore database with initial data.
// To run it, use `npm run seed:firestore`.
// Make sure you have your Firebase project configuration set up in your .env file.
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch } from 'firebase/firestore';
import { config } from 'dotenv';

// Load environment variables from .env file
config();

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const MOCK_RESOURCES = [
    // Food
    {
        id: 'res-1',
        name: 'SNAP - Food Stamps',
        category: 'Food',
        description: 'Supplemental Nutrition Assistance Program provides financial assistance for groceries to low-income individuals and families.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Statewide', city: 'Los Angeles', zip: '90012' },
        contact: { website: 'https://www.fns.usda.gov/snap/supplemental-nutrition-assistance-program' },
        eligibility: ['Low-income', 'US Citizen/Legal Resident'],
        ageGroup: ['all'],
    },
    {
        id: 'res-2',
        name: 'LA Regional Food Bank',
        category: 'Food',
        description: 'Provides free food and groceries through a network of local pantries and meal programs.',
        location: { lat: 34.0322, lng: -118.2137, address: '1734 E 41st St', city: 'Los Angeles', zip: '90058' },
        contact: { phone: '(323) 234-3030', website: 'https://www.lafoodbank.org/' },
        eligibility: ['All Welcome'],
        ageGroup: ['all'],
    },
     {
        id: 'res-wic',
        name: 'WIC - Women, Infants, Children',
        category: 'Food',
        description: 'Supplemental food program for pregnant women, new mothers, and young children.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Multiple Locations', city: 'Los Angeles', zip: '90012' },
        contact: { website: 'https://www.fns.usda.gov/wic' },
        eligibility: ['Low-income', 'Pregnant/Postpartum', 'Infant/Child < 5'],
        ageGroup: ['child', 'adult'],
    },
    {
        id: 'res-nslp',
        name: 'National School Lunch Program',
        category: 'Food',
        description: 'Provides free or reduced-price lunches for children at school. Contact your local school district to apply.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Nationwide', city: 'USA', zip: '' },
        contact: { website: 'https://www.fns.usda.gov/nslp' },
        eligibility: ['Low-income', 'School-aged Child'],
        ageGroup: ['child', 'teen'],
    },
    {
        id: 'res-food-bank-chicago',
        name: 'Greater Chicago Food Depository',
        category: 'Food',
        description: 'Chicago\'s food bank, providing food for hungry people while striving to end hunger in our community.',
        location: { lat: 41.8359, lng: -87.7288, address: '4100 W Ann Lurie Pl', city: 'Chicago', zip: '60632' },
        contact: { phone: '(773) 247-3663', website: 'https://www.chicagosfoodbank.org/' },
        eligibility: ['All Welcome'],
        ageGroup: ['all'],
    },
    {
        id: 'res-food-bank-houston',
        name: 'Houston Food Bank',
        category: 'Food',
        description: 'The largest food bank in the U.S. in distribution, leading the fight against hunger.',
        location: { lat: 29.7368, lng: -95.2831, address: '535 Portwall St', city: 'Houston', zip: '77029' },
        contact: { phone: '(713) 223-3700', website: 'https://www.houstonfoodbank.org/' },
        eligibility: ['All Welcome'],
        ageGroup: ['all'],
    },

    // Housing
    {
        id: 'res-3',
        name: 'Section 8 Housing Choice Voucher',
        category: 'Housing',
        description: 'Federal program assisting very low-income families, the elderly, and the disabled to afford decent, safe, and sanitary housing.',
        location: { lat: 34.0522, lng: -118.2437, address: 'County-wide', city: 'Los Angeles', zip: '90012' },
        contact: { website: 'https://www.hud.gov/topics/housing_choice_voucher_program_section_8' },
        eligibility: ['Very Low-income'],
        ageGroup: ['all'],
    },
    {
        id: 'res-4',
        name: 'Emergency Rental Assistance (ERA)',
        category: 'Housing',
        description: 'Provides assistance for rent and utility payments for households struggling due to the pandemic.',
        location: { lat: 34.0522, lng: -118.2437, address: 'City Hall', city: 'Los Angeles', zip: '90012' },
        contact: { website: 'https://www.consumerfinance.gov/coronavirus/mortgage-and-housing-assistance/renter-protections/find-help-with-rent-and-utilities/' },
        eligibility: ['Low-income', 'COVID-19 Hardship'],
        ageGroup: ['all'],
    },
    {
        id: 'res-housing-cov',
        name: 'Covenant House',
        category: 'Housing',
        description: 'Provides shelter, food, and crisis care for homeless and runaway youth. Offers a range of services to help youth become independent.',
        location: { lat: 34.0983, lng: -118.3259, address: '1325 N Western Ave', city: 'Hollywood', zip: '90027' },
        contact: { phone: '(323) 461-3131', website: 'https://www.covenanthouse.org/' },
        eligibility: ['Youth experiencing homelessness'],
        ageGroup: ['teen', 'adult'],
    },
    {
        id: 'res-housing-ndvh',
        name: 'National Domestic Violence Hotline',
        category: 'Housing',
        description: 'Provides 24/7 confidential support and can connect callers to local resources, including emergency shelters and housing assistance.',
        location: { lat: 30.2672, lng: -97.7431, address: 'Nationwide Hotline', city: 'USA', zip: '' },
        contact: { phone: '1-800-799-7233', website: 'https://www.thehotline.org/' },
        eligibility: ['Experiencing domestic violence'],
        ageGroup: ['all'],
    },

    // Healthcare
    {
        id: 'res-5',
        name: 'Medi-Cal',
        category: 'Healthcare',
        description: 'California\'s Medicaid program providing comprehensive healthcare services to low-income individuals and families.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Statewide', city: 'Los Angeles', zip: '90012' },
        contact: { website: 'https://www.dhcs.ca.gov/services/medi-cal' },
        eligibility: ['Low-income', 'California Resident'],
        ageGroup: ['all'],
    },
    {
        id: 'res-6',
        name: 'Venice Family Clinic',
        category: 'Healthcare',
        description: 'Provides free and low-cost quality health care to people in need, regardless of their ability to pay.',
        location: { lat: 33.9876, lng: -118.4680, address: '604 Rose Ave', city: 'Venice', zip: '90291' },
        contact: { phone: '(310) 392-8636', website: 'https://venicefamilyclinic.org/' },
        eligibility: ['All Welcome', 'Low-income', 'Uninsured'],
        ageGroup: ['all'],
    },
    {
        id: 'res-chip',
        name: 'CHIP - Health Insurance for Children',
        category: 'Healthcare',
        description: 'The Children\'s Health Insurance Program (CHIP) provides low-cost health coverage to children in families who earn too much to qualify for Medicaid.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Nationwide', city: 'USA', zip: '' },
        contact: { website: 'https://www.healthcare.gov/medicaid-chip/childrens-health-insurance-program/' },
        eligibility: ['Child < 19', 'Low-income Family'],
        ageGroup: ['child', 'teen'],
    },
    {
        id: 'res-aca',
        name: 'ACA Health Insurance Marketplace',
        category: 'Healthcare',
        description: 'Shop for and enroll in affordable health coverage. You may be able to get a premium tax credit to lower your monthly insurance payment.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Nationwide', city: 'USA', zip: '' },
        contact: { website: 'https://www.healthcare.gov/' },
        eligibility: ['Uninsured', 'Varies by plan'],
        ageGroup: ['all'],
    },
    {
        id: 'res-rehab-sa',
        name: 'Salvation Army Rehab Centers',
        category: 'Healthcare',
        description: 'Provides free and low-cost residential drug and alcohol rehabilitation programs for adults, funded through their thrift store operations.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Multiple Locations', city: 'USA', zip: '' },
        contact: { website: 'https://www.salvationarmyusa.org/usn/rehabilitation/' },
        eligibility: ['Adults seeking recovery'],
        ageGroup: ['adult'],
    },
    {
        id: 'res-rehab-samhsa',
        name: 'SAMHSA National Helpline',
        category: 'Healthcare',
        description: 'Free, confidential, 24/7, 365-day-a-year treatment referral and information service (in English and Spanish) for individuals and families facing mental and/or substance use disorders.',
        location: { lat: 38.9072, lng: -77.0369, address: 'Nationwide Helpline', city: 'USA', zip: '' },
        contact: { phone: '1-800-662-4357', website: 'https://www.samhsa.gov/find-help/national-helpline' },
        eligibility: ['All Welcome'],
        ageGroup: ['all'],
    },

    // Utilities
    {
        id: 'res-liheap',
        name: 'LIHEAP',
        category: 'Utilities',
        description: 'Low Income Home Energy Assistance Program helps families with energy costs.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Statewide', city: 'Los Angeles', zip: '90012' },
        contact: { website: 'https://www.acf.hhs.gov/ocs/low-income-home-energy-assistance-program-liheap' },
        eligibility: ['Low-income'],
        ageGroup: ['all'],
    },
    {
        id: 'res-lihwap',
        name: 'LIHWAP - Water Bill Assistance',
        category: 'Utilities',
        description: 'The Low Income Household Water Assistance Program provides funds to assist low-income households with their water and wastewater bills.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Nationwide', city: 'USA', zip: '' },
        contact: { website: 'https://www.acf.hhs.gov/ocs/programs/lihwap' },
        eligibility: ['Low-income'],
        ageGroup: ['all'],
    },
    {
        id: 'res-lifeline',
        name: 'Lifeline Program',
        category: 'Utilities',
        description: 'Provides a discount on phone or internet service for qualifying low-income consumers to ensure that all Americans have access to essential communications services.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Nationwide', city: 'USA', zip: '' },
        contact: { website: 'https://www.lifelinesupport.org/' },
        eligibility: ['Low-income', 'SNAP/Medicaid recipient'],
        ageGroup: ['all'],
    },
    // Childcare
    {
        id: 'res-headstart',
        name: 'Head Start / Early Head Start',
        category: 'Childcare',
        description: 'Promotes school readiness of infants, toddlers, and preschool-aged children from low-income families.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Multiple Locations', city: 'Los Angeles', zip: '90012' },
        contact: { website: 'https://eclkc.ohs.acf.hhs.gov/programs/article/head-start-programs' },
        eligibility: ['Low-income', 'Child 0-5'],
        ageGroup: ['child'],
    },
     // Financial Aid
    {
        id: 'res-tanf',
        name: 'TANF (CalWORKs)',
        category: 'Financial Aid',
        description: 'Temporary Assistance for Needy Families provides cash aid and services to eligible needy California families.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Statewide', city: 'Los Angeles', zip: '90012' },
        contact: { website: 'https://www.cdss.ca.gov/calworks' },
        eligibility: ['Low-income', 'Has a Child'],
        ageGroup: ['child', 'adult'],
    },
    {
        id: 'res-vita',
        name: 'IRS VITA - Free Tax Prep',
        category: 'Financial Aid',
        description: 'The Volunteer Income Tax Assistance (VITA) program offers free basic tax return preparation to qualified individuals.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Nationwide', city: 'USA', zip: '' },
        contact: { website: 'https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers' },
        eligibility: ['Low-to-moderate income', 'Disabled', 'Limited English'],
        ageGroup: ['all'],
    },
     // Education
    {
        id: 'res-pell',
        name: 'Federal Pell Grant',
        category: 'Education',
        description: 'Federal grant for undergraduate students with exceptional financial need. Does not have to be repaid.',
        location: { lat: 34.0522, lng: -118.2437, address: 'Nationwide', city: 'USA', zip: '' },
        contact: { website: 'https://studentaid.gov/understand-aid/types/grants/pell' },
        eligibility: ['Undergraduate Student', 'Financial Need'],
        ageGroup: ['teen', 'adult'],
    },
     // Legal
    {
        id: 'res-legal-aid',
        name: 'Legal Aid Foundation of Los Angeles',
        category: 'Legal',
        description: 'Provides free legal assistance to low-income people in civil matters like housing, immigration, and family law.',
        location: { lat: 34.0435, lng: -118.2520, address: '1102 S. Grand Ave.', city: 'Los Angeles', zip: '90015' },
        contact: { phone: '(800) 399-4529', website: 'https://lafla.org/' },
        eligibility: ['Low-income', 'LA County Resident'],
        ageGroup: ['all'],
    },
    // Disaster Relief
    {
        id: 'res-disaster-fema',
        name: 'DisasterAssistance.gov',
        category: 'Disaster Relief',
        description: 'The official federal government website to find and apply for disaster assistance from federal agencies.',
        location: { lat: 38.8951, lng: -77.0364, address: 'Nationwide', city: 'USA', zip: '' },
        contact: { website: 'https://www.disasterassistance.gov/' },
        eligibility: ['Affected by federal disaster declaration'],
        ageGroup: ['all'],
    },
    {
        id: 'res-disaster-ca-cdss',
        name: 'CA Dept. of Social Services Disaster Help',
        category: 'Disaster Relief',
        description: 'Provides information and resources for Californians affected by disasters, including food, housing, and financial assistance.',
        location: { lat: 38.5816, lng: -121.4944, address: 'Statewide', city: 'California', zip: '' },
        contact: { website: 'https://www.cdss.ca.gov/disaster-help-center' },
        eligibility: ['California resident', 'Disaster-affected'],
        ageGroup: ['all'],
    },
    {
        id: 'res-disaster-la-county',
        name: 'LA County Disaster Recovery',
        category: 'Disaster Relief',
        description: 'Official resource hub for Los Angeles County residents to find help and information during and after a disaster.',
        location: { lat: 34.0522, lng: -118.2437, address: 'County-wide', city: 'Los Angeles', zip: '90012' },
        contact: { website: 'https://recovery.lacounty.gov/resources/' },
        eligibility: ['LA County resident'],
        ageGroup: ['all'],
    },
    {
        id: 'res-disaster-cafire-save',
        name: 'CA Fire Foundation - SAVE Program',
        category: 'Disaster Relief',
        description: 'Supplying Aid to Victims of Emergency (SAVE) program provides frontline firefighters with gift cards to distribute to eligible victims of fire and other natural disasters.',
        location: { lat: 38.5816, lng: -121.4944, address: 'Statewide', city: 'California', zip: '' },
        contact: { website: 'https://www.cafirefoundation.org/what-we-do/for-communities/save' },
        eligibility: ['Victim of fire/natural disaster', 'Referred by firefighter'],
        ageGroup: ['all'],
    }
];

const main = async () => {
    if (!firebaseConfig.projectId) {
        console.error("Firebase project ID is not configured. Please check your .env file.");
        return;
    }

    console.log(`Initializing Firebase for project: ${firebaseConfig.projectId}`);
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    const resourcesCollection = collection(db, 'resources');

    console.log("Starting to seed resources...");
    const batch = writeBatch(db);

    MOCK_RESOURCES.forEach(resource => {
        const { id, ...data } = resource;
        const docRef = collection(db, 'resources').doc(id);
        batch.set(docRef, data);
    });

    try {
        await batch.commit();
        console.log(`Successfully seeded ${MOCK_RESOURCES.length} resources.`);
    } catch (error) {
        console.error("Error seeding Firestore:", error);
    } finally {
        // Firestore doesn't need an explicit close() for the client app SDK
        // In Node.js server environments, you might see db.terminate()
        process.exit(0);
    }
}

main();
