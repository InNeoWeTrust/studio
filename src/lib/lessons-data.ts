
import { BrainCircuit, Bot, Code } from '@/components/icons';

export type LessonTopic = {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
};

export const MOCK_LESSONS: LessonTopic[] = [
    {
        id: 'prompt-engineering',
        title: 'Prompt Engineering',
        description: 'Learn the art and science of crafting effective prompts to get the best results from AI models.',
        icon: <BrainCircuit />,
    },
    {
        id: 'vibe-coding',
        title: 'Vibe Coding',
        description: 'Explore a new way of coding that focuses on creativity, intuition, and achieving flow state.',
        icon: <Bot />,
    },
    {
        id: 'computer-programming',
        title: 'Computer Programming',
        description: 'Master the foundational concepts of programming, from variables to algorithms.',
        icon: <Code />,
    },
];
