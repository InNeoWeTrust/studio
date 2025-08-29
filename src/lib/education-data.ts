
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
    amount: string;
    deadline: string;
    eligibility: string[];
    url: string;
};

export const MOCK_SCHOLARSHIPS: Scholarship[] = [
    {
        id: 'scholarship-1',
        title: 'Future Leaders in Tech Scholarship',
        description: 'A scholarship for underrepresented students pursuing a degree in computer science or a related field.',
        category: 'Scholarships',
        organization: 'Tech for Tomorrow Foundation',
        amount: '$10,000',
        deadline: format(addMonths(new Date(), 2), 'PPP'),
        eligibility: ['Undergraduate', 'Computer Science', 'Latino', 'Black'],
        url: '#',
    },
    {
        id: 'scholarship-2',
        title: 'Community Arts Grant',
        description: 'Provides funding for local artists to create public art projects that reflect community values.',
        category: 'Grants',
        organization: 'City Arts Council',
        amount: '$5,000',
        deadline: format(addMonths(new Date(), 1), 'PPP'),
        eligibility: ['All Levels', 'Arts', 'Community Project'],
        url: '#',
    },
    {
        id: 'scholarship-3',
        title: 'Environmental Justice Fellowship',
        description: 'A one-year fellowship for recent graduates passionate about environmental policy and community advocacy.',
        category: 'Fellowships',
        organization: 'Green Future Initiative',
        amount: 'Paid Fellowship',
        deadline: format(addMonths(new Date(), 3), 'PPP'),
        eligibility: ['Graduate', 'Environmental Science', 'Policy'],
        url: '#',
    },
    {
        id: 'scholarship-4',
        title: 'First-Generation Scholars Program',
        description: 'Comprehensive financial and academic support for first-generation college students.',
        category: 'Scholarships',
        organization: 'United Education Fund',
        amount: 'Full Tuition',
        deadline: format(addMonths(new Date(), 4), 'PPP'),
        eligibility: ['Undergraduate', 'First-Generation'],
        url: '#',
    },
    {
        id: 'scholarship-5',
        title: 'Digital Skills for Entrepreneurs Workshop',
        description: 'A free 2-day workshop covering digital marketing, web development, and business planning for aspiring entrepreneurs.',
        category: 'Workshops',
        organization: 'Small Business Alliance',
        amount: 'Free Workshop',
        deadline: format(addMonths(new Date(), 0), 'PPP'),
        eligibility: ['All Levels', 'Business', 'Workshop'],
        url: '#',
    },
    {
        id: 'scholarship-6',
        title: 'Native American Health Sciences Grant',
        description: 'Financial assistance for Native American students enrolled in health and medical degree programs.',
        category: 'Grants',
        organization: 'Tribal Health Scholars',
        amount: '$15,000',
        deadline: format(addMonths(new Date(), 2), 'PPP'),
        eligibility: ['Graduate', 'Healthcare', 'Native American'],
        url: '#',
    }
];
