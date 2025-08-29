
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
    deadline: string;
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
        deadline: format(addMonths(new Date(), 2), 'PPP'),
        tags: ['Undergraduate', 'STEM', 'Latino', 'Black', 'First-Gen'],
        url: '#',
    },
    {
        id: 'scholarship-2',
        title: 'Community Arts Grant',
        description: 'Provides funding for local artists to create public art projects that reflect community values.',
        category: 'Grants',
        organization: 'City Arts Council',
        amount: 5000,
        deadline: format(addMonths(new Date(), 1), 'PPP'),
        tags: ['All Levels', 'Arts', 'Community Project'],
        url: '#',
    },
    {
        id: 'scholarship-3',
        title: 'Environmental Justice Fellowship',
        description: 'A one-year fellowship for recent graduates passionate about environmental policy and community advocacy.',
        category: 'Fellowships',
        organization: 'Green Future Initiative',
        amount: 45000, // Representing a stipend
        deadline: format(addMonths(new Date(), 3), 'PPP'),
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
        deadline: format(addMonths(new Date(), 4), 'PPP'),
        tags: ['Undergraduate', 'First-Gen'],
        url: '#',
    },
    {
        id: 'scholarship-5',
        title: 'Digital Skills for Entrepreneurs Workshop',
        description: 'A free 2-day workshop covering digital marketing, web development, and business planning for aspiring entrepreneurs.',
        category: 'Workshops',
        organization: 'Small Business Alliance',
        amount: 0,
        deadline: format(addMonths(new Date(), 0), 'PPP'),
        tags: ['All Levels', 'Business', 'Workshop', 'Community'],
        url: '#',
    },
    {
        id: 'scholarship-6',
        title: 'Native American Health Sciences Grant',
        description: 'Financial assistance for Native American students enrolled in health and medical degree programs.',
        category: 'Grants',
        organization: 'Tribal Health Scholars',
        amount: 15000,
        deadline: format(addMonths(new Date(), 2), 'PPP'),
        tags: ['Graduate', 'Healthcare', 'Native American'],
        url: '#',
    },
    {
        id: 'scholarship-7',
        title: 'Women in STEM Leadership Award',
        description: 'Recognizing outstanding women pursuing leadership roles in STEM fields.',
        category: 'Scholarships',
        organization: 'Women in Tech Org',
        amount: 20000,
        deadline: format(addMonths(new Date(), 3), 'PPP'),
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
        deadline: format(addMonths(new Date(), 1), 'PPP'),
        tags: ['All Levels', 'LGBTQ+', 'Leadership', 'Community'],
        url: '#',
    },
];
