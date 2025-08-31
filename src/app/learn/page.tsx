
"use client";

import Link from 'next/link';
import { ArrowLeft, BookOpen, CheckCircle, List, BrainCircuit, Bot, Code, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from '@/components/ui/progress';

type Lesson = {
    title: string;
};

type LessonTopic = {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    lessons: Lesson[];
};

const MOCK_LESSONS: LessonTopic[] = [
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


export default function LearnPage() {
    // This state would eventually come from a user's profile in Firestore
    const userProgress = {
        'ai-basics': 50,
        'prompt-engineering': 25,
        'vibe-coding': 0,
        'computer-programming': 0,
    };
    
    const totalProgress = Math.round(
        (Object.values(userProgress).reduce((a, b) => a + b, 0) / (MOCK_LESSONS.length * 100)) * 100
    );

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex items-center justify-between p-4 border-b shrink-0 sticky top-0 bg-background/95 backdrop-blur z-10">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/">
                        <ArrowLeft />
                    </Link>
                </Button>
                <div className="flex items-center gap-3">
                    <BookOpen className="size-8 text-primary" />
                    <div>
                        <h1 className="text-xl font-bold">Learn with Voz</h1>
                        <p className="text-xs text-muted-foreground">Your hub for mastering AI and code.</p>
                    </div>
                </div>
            </div>
             <Button variant="outline" asChild>
                <Link href="/">
                    Return to Map
                </Link>
            </Button>
        </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
            <Card className="bg-muted/50 border-primary/20">
                <CardHeader>
                    <CardTitle>Welcome to Learn by Voz!</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                       Here you’ll find curated lessons designed to help you effectively use AI, understand Prompt Engineering, explore Vibe Coding, and gain a beginner-to-intermediate grasp of Computer Programming.
                    </p>
                </CardContent>
            </Card>

            <div className="space-y-4">
                 <div>
                    <div className="flex justify-between items-center mb-2">
                        <h2 className="text-lg font-semibold">Your Progress</h2>
                        <span className="text-primary font-bold">{totalProgress}% Complete</span>
                    </div>
                    <Progress value={totalProgress} />
                </div>
                <Tabs defaultValue="ai-basics" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
                         {MOCK_LESSONS.map(topic => (
                            <TabsTrigger key={topic.id} value={topic.id}>{topic.title}</TabsTrigger>
                        ))}
                    </TabsList>
                    {MOCK_LESSONS.map(topic => (
                        <TabsContent key={topic.id} value={topic.id} className="mt-6">
                            <Card>
                                <CardHeader>
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-primary/10 text-primary rounded-lg shrink-0">
                                            {topic.icon}
                                        </div>
                                        <div>
                                            <CardTitle>{topic.title}</CardTitle>
                                            <CardDescription className="mt-1">{topic.description}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-3">
                                        {topic.lessons.map(lesson => (
                                            <li key={lesson.title} className="flex items-center justify-between p-3 rounded-md bg-muted/50">
                                                <div className="flex items-center gap-3">
                                                    <List className="size-4 text-muted-foreground" />
                                                    <span className="font-medium">{lesson.title}</span>
                                                </div>
                                                <Button size="sm" variant="outline">Start</Button>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    ))}
                </Tabs>
            </div>
            
            <Card className="text-center p-8 bg-gradient-to-br from-primary/80 to-accent/80 text-primary-foreground">
                <div className="flex justify-center mb-4">
                    <CheckCircle className="size-12" />
                </div>
                <h3 className="text-2xl font-bold">You're on Your Way!</h3>
                <p className="mt-2 text-primary-foreground/80">
                   Track your progress as you complete lessons. Unlock your Voz Certificate of Intermediate AI & Coding Understanding!
                </p>
                <Button variant="secondary" className="mt-6" disabled>
                    Share Your Achievement (Coming Soon)
                </Button>
            </Card>

            <footer className="text-center text-sm text-muted-foreground pt-4">
                 🌍 Learn. Create. Build. Powered by VOS.
            </footer>
        </div>
      </main>
    </div>
  );
}
