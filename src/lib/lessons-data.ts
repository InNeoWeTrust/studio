
import type { ReactNode } from "react";
import { Sparkles, BrainCircuit, Bot, Code } from "@/components/icons";

export type LessonContent = {
    type: 'quiz';
    questions: {
        question: string;
        options: string[];
        answer: string;
    }[];
} | {
    type: 'video';
    url: string;
}

export type Lesson = {
    id: string;
    title: string;
    content?: LessonContent;
};

export type LessonTopic = {
    id: string;
    title: string;
    description: string;
    icon: ReactNode;
    lessons: Lesson[];
};
