
import { format, addMonths } from 'date-fns';

export const SCHOLARSHIP_CATEGORIES = [
    'Scholarships',
    'Grants',
    'Fellowships',
    'Workshops',
] as const;

export type ScholarshipCategory = (typeof SCHOLARSHIP_CATEGORIES)[number];

export type Scholarship = {
    id: string;
    title: string;
    description: string;
    category: ScholarshipCategory;
    organization: string;
    amount: number;
    deadlineMonths: number;
    tags: string[];
    url: string;
};

export const MOCK_SCHOLARSHIPS: Scholarship[] = [
    {
        id: 'scholarship-1',
        title: 'Future Leaders in Tech Scholarship',
        description: 'A scholarship for underrepresented students pursuing a degree in computer science or a related field.',
        category: 'Scholarships',
        organization: 'Tech for Tomorrow Foundation',
        amount: 10000,
        deadlineMonths: 2,
        tags: ['Undergraduate', 'STEM', 'Latino', 'Black', 'First-Gen'],
        url: '#',
    },
    {
        id: 'scholarship-9',
        title: 'UNCF General Scholarship',
        description: 'Provides financial assistance to deserving Black students to help them pursue their undergraduate degrees.',
        category: 'Scholarships',
        organization: 'United Negro College Fund',
        amount: 5000,
        deadlineMonths: 3,
        tags: ['Undergraduate', 'African American', 'All Majors'],
        url: '#',
    },
    {
        id: 'scholarship-10',
        title: 'NAACP Legal Defense Fund Scholarship',
        description: 'Supports African American students pursuing law degrees who are committed to civil rights.',
        category: 'Scholarships',
        organization: 'NAACP LDF',
        amount: 15000,
        deadlineMonths: 4,
        tags: ['Graduate', 'Law', 'Civil Rights', 'Black'],
        url: '#',
    },
    {
        id: 'scholarship-2',
        title: 'Community Arts Grant',
        description: 'Provides funding for local artists to create public art projects that reflect community values.',
        category: 'Grants',
        organization: 'City Arts Council',
        amount: 5000,
        deadlineMonths: 1,
        tags: ['All Levels', 'Arts', 'Community Project'],
        url: '#',
    },
    {
        id: 'scholarship-11',
        title: 'Blacks at Microsoft (BAM) Scholarship',
        description: 'A scholarship for Black and African American high school seniors who plan to pursue a degree in technology.',
        category: 'Scholarships',
        organization: 'Microsoft',
        amount: 20000,
        deadlineMonths: 2,
        tags: ['Undergraduate', 'STEM', 'Technology', 'African American'],
        url: '#',
    },
    {
        id: 'scholarship-3',
        title: 'Environmental Justice Fellowship',
        description: 'A one-year fellowship for recent graduates passionate about environmental policy and community advocacy.',
        category: 'Fellowships',
        organization: 'Green Future Initiative',
        amount: 45000, // Representing a stipend
        deadlineMonths: 3,
        tags: ['Graduate', 'Environmental Science', 'Policy', 'Advocacy'],
        url: '#',
    },
    {
        id: 'scholarship-4',
        title: 'First-Generation Scholars Program',
        description: 'Comprehensive financial and academic support for first-generation college students.',
        category: 'Scholarships',
        organization: 'United Education Fund',
        amount: 50000, // Representing full tuition
        deadlineMonths: 4,
        tags: ['Undergraduate', 'First-Gen'],
        url: '#',
    },
    {
        id: 'scholarship-13',
        title: 'Hispanic Scholarship Fund',
        description: 'Supports Hispanic and Latino students in their pursuit of higher education across all fields.',
        category: 'Scholarships',
        organization: 'HSF',
        amount: 5000,
        deadlineMonths: 2,
        tags: ['Undergraduate', 'Graduate', 'Latino', 'Hispanic', 'All Majors'],
        url: '#',
    },
    {
        id: 'scholarship-5',
        title: 'Digital Skills for Entrepreneurs Workshop',
        description: 'A free 2-day workshop covering digital marketing, web development, and business planning for aspiring entrepreneurs.',
        category: 'Workshops',
        organization: 'Small Business Alliance',
        amount: 0,
        deadlineMonths: 0,
        tags: ['All Levels', 'Business', 'Workshop', 'Community'],
        url: '#',
    },
    {
        id: 'scholarship-14',
        title: 'Ascend AAPI Leadership Scholarship',
        description: 'Awarded to Asian American/Pacific Islander students who demonstrate leadership and academic excellence.',
        category: 'Scholarships',
        organization: 'Ascend Foundation',
        amount: 10000,
        deadlineMonths: 3,
        tags: ['Undergraduate', 'Leadership', 'AAPI', 'Business', 'STEM'],
        url: '#',
    },
    {
        id: 'scholarship-6',
        title: 'Native American Health Sciences Grant',
        description: 'Financial assistance for Native American students enrolled in health and medical degree programs.',
        category: 'Grants',
        organization: 'Tribal Health Scholars',
        amount: 15000,
        deadlineMonths: 2,
        tags: ['Graduate', 'Healthcare', 'Native American'],
        url: '#',
    },
    {
        id: 'scholarship-15',
        title: 'Minority Leaders in Public Health Grant',
        description: 'A grant for minority students pursuing graduate degrees in public health to address health disparities in their communities.',
        category: 'Grants',
        organization: 'The Health Equity Foundation',
        amount: 25000,
        deadlineMonths: 5,
        tags: ['Graduate', 'Healthcare', 'Public Health', 'Minority', 'Community'],
        url: '#',
    },
    {
        id: 'scholarship-12',
        title: 'American Indian College Fund Scholarship',
        description: 'Provides comprehensive scholarship support for Native American students pursuing higher education at tribal colleges and universities.',
        category: 'Scholarships',
        organization: 'American Indian College Fund',
        amount: 7500,
        deadlineMonths: 5,
        tags: ['Undergraduate', 'Graduate', 'Native American', 'Tribal College'],
        url: '#',
    },
    {
        id: 'scholarship-7',
        title: 'Women in STEM Leadership Award',
        description: 'Recognizing outstanding women pursuing leadership roles in STEM fields.',
        category: 'Scholarships',
        organization: 'Women in Tech Org',
        amount: 20000,
        deadlineMonths: 3,
        tags: ['Graduate', 'STEM', 'Women', 'Leadership'],
        url: '#',
    },
    {
        id: 'scholarship-8',
        title: 'Pride Foundation Scholarship',
        description: 'A scholarship for LGBTQ+ students who are leaders in their communities.',
        category: 'Scholarships',
        organization: 'Pride Foundation',
        amount: 8000,
        deadlineMonths: 1,
        tags: ['All Levels', 'LGBTQ+', 'Leadership', 'Community'],
        url: '#',
    },
];
