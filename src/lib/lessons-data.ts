
import { BrainCircuit, Bot, Code, Sparkles } from '@/components/icons';

export type Lesson = {
    title: string;
};

export type LessonTopic = {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    lessons: Lesson[];
};

export const MOCK_LESSONS: LessonTopic[] = [
    {
        id: 'ai-basics',
        title: 'AI Basics',
        description: 'Understand how AI works, what it can and cannot do, and how to interact with AI systems responsibly.',
        icon: <Sparkles />,
        lessons: [
            { title: "What is AI?" },
            { title: "Responsible AI Use" },
            { title: "Everyday AI Applications" },
            { title: "Best Practices for AI Interaction" }
        ]
    },
    {
        id: 'prompt-engineering',
        title: 'Prompt Engineering',
        description: 'Learn how to craft powerful and precise prompts to get the best results from AI.',
        icon: <BrainCircuit />,
        lessons: [
            { title: "Prompt Basics: Questions vs Commands" },
            { title: "Context & Clarity" },
            { title: "Chaining Prompts" },
            { title: "Intermediate Prompting Techniques" }
        ]
    },
    {
        id: 'vibe-coding',
        title: 'Vibe Coding',
        description: 'Explore creative coding concepts to shape unique experiences through Voz’s Vibe Coding approach.',
        icon: <Bot />,
        lessons: [
            { title: "What is Vibe Coding?" },
            { title: "Experimenting with Code + Aesthetics" },
            { title: "Building Vibes into UX" },
            { title: "Intermediate Vibe Projects" }
        ]
    },
    {
        id: 'computer-programming',
        title: 'Computer Programming',
        description: 'Gain a foundation in computer programming concepts and learn to read/write code at an intermediate level.',
        icon: <Code />,
        lessons: [
            { title: "Intro to Programming Languages" },
            { title: "Variables & Data Types" },
            { title: "Loops & Conditionals" },
            { title: "Functions & APIs" },
            { title: "Intermediate Problem Solving" }
        ]
    },
];
