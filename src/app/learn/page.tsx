
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, CheckCircle, List, Sparkles, BrainCircuit, Bot, Code, ShieldCheck, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from '@/components/ui/progress';
import { LessonDialog } from '@/components/lesson-dialog';
import type { Lesson, LessonTopic } from '@/lib/lessons-data';

const MOCK_LESSONS: LessonTopic[] = [
    {
        id: 'ai-basics',
        title: 'AI Basics',
        description: 'Understand how AI works, what it can and cannot do, and how to interact with AI systems responsibly.',
        icon: <Sparkles />,
        lessons: [
            { id: 'ai-1', title: "What is AI?", content: { type: 'quiz', questions: [{ question: 'Which of these is an example of AI?', options: ['A calculator', 'A self-driving car', 'A microwave'], answer: 'A self-driving car' }] } },
            { id: 'ai-2', title: "Responsible AI Use" },
            { id: 'ai-3', title: "Everyday AI Applications" },
            { id: 'ai-4', title: "Best Practices for AI Interaction" }
        ]
    },
    {
        id: 'prompt-engineering',
        title: 'Prompt Engineering',
        description: 'Learn how to craft powerful and precise prompts to get the best results from AI.',
        icon: <BrainCircuit />,
        lessons: [
            { id: 'pe-1', title: "Prompt Basics: Questions vs Commands" },
            { id: 'pe-2', title: "Context & Clarity" },
            { id: 'pe-3', title: "Chaining Prompts" },
            { id: 'pe-4', title: "Intermediate Prompting Techniques" }
        ]
    },
    {
        id: 'vibe-coding',
        title: 'Vibe Coding',
        description: 'Explore creative coding concepts to shape unique experiences through Voz’s Vibe Coding approach.',
        icon: <Bot />,
        lessons: [
            { id: 'vb-1', title: "What is Vibe Coding?" },
            { id: 'vb-2', title: "Experimenting with Code + Aesthetics" },
            { id: 'vb-3', title: "Building Vibes into UX" },
            { id: 'vb-4', title: "Intermediate Vibe Projects" }
        ]
    },
    {
        id: 'computer-programming',
        title: 'Computer Programming',
        description: 'Gain a foundation in computer programming concepts and learn to read/write code at an intermediate level.',
        icon: <Code />,
        lessons: [
            { id: 'cp-1', title: "Intro to Programming Languages" },
            { id: 'cp-2', title: "Variables & Data Types" },
            { id: 'cp-3', title: "Loops & Conditionals" },
            { id: 'cp-4', title: "Functions & APIs" },
            { id: 'cp-5', title: "Intermediate Problem Solving" }
        ]
    },
];


export default function LearnPage() {
    const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
    const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

    const handleStartLesson = (lesson: Lesson) => {
        setActiveLesson(lesson);
    };

    const handleCompleteLesson = (lessonId: string) => {
        setCompletedLessons(prev => new Set(prev).add(lessonId));
        setActiveLesson(null);
    };
    
    const totalLessons = MOCK_LESSONS.reduce((acc, topic) => acc + topic.lessons.length, 0);
    const totalProgress = Math.round((completedLessons.size / totalLessons) * 100);

  return (
    <>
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
                        <p className="text-xs text-muted-foreground">Your hub for AI, code, and community rights.</p>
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
                    <CardTitle>Welcome to the Voz Learning Hub!</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                       Here you’ll find curated lessons and resources designed to help you effectively use AI, understand your rights, and gain a beginner-to-intermediate grasp of Computer Programming.
                    </p>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 text-primary rounded-lg shrink-0">
                             <ShieldCheck />
                        </div>
                        <div>
                            <CardTitle>Your Protest Rules and Law</CardTitle>
                            <CardDescription className="mt-1">Know your rights. Here are essential resources for immigrants and protestors in the U.S.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="p-4 border rounded-lg flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold">10 Things Noncitizen Protestors Need to Know</h3>
                            <p className="text-sm text-muted-foreground">From the Immigrant Legal Resource Center (ILRC)</p>
                        </div>
                        <Button asChild>
                            <a href="https://www.ilrc.org/resources/10-things-noncitizen-protestors-need-know" target="_blank" rel="noopener noreferrer">
                                Read Now <ExternalLink className="ml-2"/>
                            </a>
                        </Button>
                    </div>
                     <div className="p-4 border rounded-lg flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold">Know Your Rights: Immigrants' Rights</h3>
                            <p className="text-sm text-muted-foreground">From the American Civil Liberties Union (ACLU)</p>
                        </div>
                        <Button asChild>
                           <a href="https://www.aclu.org/know-your-rights/immigrants-rights" target="_blank" rel="noopener noreferrer">
                                View Guide <ExternalLink className="ml-2"/>
                            </a>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-4">
                 <div>
                    <div className="flex justify-between items-center mb-2">
                        <h2 className="text-lg font-semibold">Your A.I. Learning Progress</h2>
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
                                        {topic.lessons.map(lesson => {
                                            const isCompleted = completedLessons.has(lesson.id);
                                            return (
                                                <li key={lesson.id} className="flex items-center justify-between p-3 rounded-md bg-muted/50">
                                                    <div className="flex items-center gap-3">
                                                        {isCompleted ? <CheckCircle className="size-4 text-green-500" /> : <List className="size-4 text-muted-foreground" />}
                                                        <span className={`font-medium ${isCompleted ? 'text-muted-foreground line-through' : ''}`}>{lesson.title}</span>
                                                    </div>
                                                    <Button size="sm" variant={isCompleted ? "secondary" : "outline"} onClick={() => handleStartLesson(lesson)} disabled={isCompleted}>
                                                        {isCompleted ? "Completed" : "Start"}
                                                    </Button>
                                                </li>
                                            )
                                        })}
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
    {activeLesson && (
        <LessonDialog
            lesson={activeLesson}
            onClose={() => setActiveLesson(null)}
            onComplete={handleCompleteLesson}
        />
    )}
    </>
  );
}
