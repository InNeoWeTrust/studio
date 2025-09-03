
"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Link from 'next/link';
import { ArrowLeft, GraduationCap, Search, SlidersHorizontal, BookOpen, CheckCircle, List, Sparkles, BrainCircuit, Bot, Code, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SCHOLARSHIP_CATEGORIES, type ScholarshipCategory } from "@/lib/education-data";
import type { Scholarship } from "@/lib/education-data";
import { ScholarshipCard } from "@/components/scholarship-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { addMonths } from "date-fns";
import { findOpportunities } from "@/ai/flows/find-opportunities-flow";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { DiverseCollegesList } from "@/components/diverse-colleges-list";
import { Progress } from '@/components/ui/progress';
import { LessonDialog } from '@/components/lesson-dialog';
import type { Lesson, LessonTopic } from '@/lib/lessons-data';
import { EnglishQuiz } from "@/components/english-quiz";
import { WordOfTheDay } from "@/components/word-of-the-day";


const LOCAL_STORAGE_KEY_PROFILE = "voz-user-profile";
const EDUCATION_TABS = [...SCHOLARSHIP_CATEGORIES, 'AI & Coding', 'Learn English'] as const;
type EducationTab = typeof EDUCATION_TABS[number];


// Copied from former learn/page.tsx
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

export default function EducationPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
    const [sortBy, setSortBy] = useState("relevance");
    const [allOpportunities, setAllOpportunities] = useState<Scholarship[]>([]);
    const [allTags, setAllTags] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const [userProfile, setUserProfile] = useState({
        educationLevel: "",
        fieldOfStudy: "",
        location: ""
    });

    // State from learn/page.tsx
    const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
    const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

    const handleStartLesson = (lesson: Lesson) => setActiveLesson(lesson);
    const handleCompleteLesson = (lessonId: string) => {
        setCompletedLessons(prev => new Set(prev).add(lessonId));
        setActiveLesson(null);
    };
    
    const totalLessons = MOCK_LESSONS.reduce((acc, topic) => acc + topic.lessons.length, 0);
    const totalProgress = totalLessons > 0 ? Math.round((completedLessons.size / totalLessons) * 100) : 0;


    const loadOpportunities = useCallback(async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/opportunities');
            if (!response.ok) throw new Error('Failed to fetch opportunities');
            const allFetchedOpportunities: Scholarship[] = await response.json();
            
            const uniqueTags = [...new Set(allFetchedOpportunities.flatMap(s => s.tags))];
            setAllTags(uniqueTags);

            const result = await findOpportunities({ userProfile, allOpportunities: allFetchedOpportunities });
            setAllOpportunities(result.recommended);

        } catch (error) {
            console.error("Error fetching opportunities:", error);
            setAllOpportunities([]); 
        } finally {
            setLoading(false);
        }
    }, [userProfile]);


    useEffect(() => {
        const storedProfile = localStorage.getItem(LOCAL_STORAGE_KEY_PROFILE);
        if (storedProfile) {
            try {
                setUserProfile(JSON.parse(storedProfile));
            } catch (error) {
                console.error("Failed to parse profile from local storage", error);
            }
        }
    }, []);

    useEffect(() => {
        loadOpportunities();
    }, [loadOpportunities]);


    const handleTagToggle = (tag: string) => {
        setSelectedTags(prev => {
            const newSet = new Set(prev);
            if (newSet.has(tag)) newSet.delete(tag); else newSet.add(tag);
            return newSet;
        });
    };

    const getDeadline = (item: Scholarship) => addMonths(new Date(), item.deadlineMonths).getTime();

    const filteredAndSortedScholarships = (category: ScholarshipCategory): Scholarship[] => {
        let items: Scholarship[] = allOpportunities.filter(item => item.category === category);

        if (searchQuery) {
            items = items.filter(item =>
                item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (selectedTags.size > 0) {
            items = items.filter(item => item.tags.some(tag => selectedTags.has(tag)));
        }

        if (sortBy !== 'relevance') {
            items.sort((a, b) => {
                if (sortBy === 'amount') return b.amount - a.amount;
                if (sortBy === 'location') return a.location.localeCompare(b.location);
                return getDeadline(a) - getDeadline(b);
            });
        }

        return items;
    };

    const renderOpportunities = (category: ScholarshipCategory) => {
        const scholarships = filteredAndSortedScholarships(category);
        if (loading) {
            return (
                <div className="p-4 md:p-8 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {Array.from({length: 6}).map((_, i) => <Skeleton key={i} className="h-96 w-full" />)}
                </div>
            )
        }
        return (
            <div className="space-y-8 p-4 md:p-8">
                {scholarships.length > 0 ? (
                    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        {scholarships.map((item) => <ScholarshipCard key={item.id} item={item} />)}
                    </div>
                ) : (
                    <div className="text-center text-muted-foreground py-16 col-span-full">
                        <p>No opportunities found for this category or matching your filters.</p>
                    </div>
                )}
            </div>
        );
    }


    return (
        <>
        <div className="flex flex-col h-full bg-background">
             <header className="flex items-center justify-between p-4 border-b shrink-0 gap-4">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/">
                            <ArrowLeft />
                        </Link>
                    </Button>
                    <div className="flex items-center gap-3">
                        <GraduationCap className="size-8 text-primary" />
                        <div>
                             <h1 className="text-xl font-bold">Education Hub</h1>
                             <p className="text-xs text-muted-foreground">Find scholarships, grants, and more.</p>
                        </div>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                        <Input 
                            placeholder="Search opportunities..."
                            className="pl-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                           <Button variant="outline">
                                <SlidersHorizontal className="mr-2"/>
                                Filter by Tag
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuLabel>Filter by Tag</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {allTags.map(tag => (
                                <DropdownMenuCheckboxItem key={tag} checked={selectedTags.has(tag)} onCheckedChange={() => handleTagToggle(tag)}>
                                    {tag}
                                </DropdownMenuCheckboxItem>
                            ))}
                        </DropdownMenuContent>
                     </DropdownMenu>
                    <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Sort by..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="relevance">Sort by Relevance</SelectItem>
                            <SelectItem value="deadline">Sort by Deadline</SelectItem>
                            <SelectItem value="amount">Sort by Amount</SelectItem>
                            <SelectItem value="location">Sort by Location</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
            </header>

            <main className="flex-1 overflow-y-auto">
                 <Tabs defaultValue={EDUCATION_TABS[0]} className="h-full flex flex-col">
                    <div className="p-4 border-b">
                        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
                            {EDUCATION_TABS.map((category) => (
                                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                            ))}
                        </TabsList>
                    </div>
                    {SCHOLARSHIP_CATEGORIES.map((category) => (
                         <TabsContent key={category} value={category} className="flex-1 overflow-y-auto">
                            <ScrollArea className="h-full">
                               {renderOpportunities(category)}
                            </ScrollArea>
                        </TabsContent>
                    ))}
                    <TabsContent value={'AI & Coding'} className="flex-1 overflow-y-auto">
                        <ScrollArea className="h-full">
                            <div className="max-w-4xl mx-auto space-y-8 p-4 md:p-8">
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
                                            {MOCK_LESSONS.map(topic => <TabsTrigger key={topic.id} value={topic.id}>{topic.title}</TabsTrigger>)}
                                        </TabsList>
                                        {MOCK_LESSONS.map(topic => (
                                            <TabsContent key={topic.id} value={topic.id} className="mt-6">
                                                <Card>
                                                    <CardHeader>
                                                        <div className="flex items-start gap-4">
                                                            <div className="p-3 bg-primary/10 text-primary rounded-lg shrink-0">{topic.icon}</div>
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
                                    <div className="flex justify-center mb-4"><CheckCircle className="size-12" /></div>
                                    <h3 className="text-2xl font-bold">You're on Your Way!</h3>
                                    <p className="mt-2 text-primary-foreground/80">
                                    Track your progress as you complete lessons. Unlock your Voz Certificate of Intermediate AI & Coding Understanding!
                                    </p>
                                    <Button variant="secondary" className="mt-6" disabled>Share Your Achievement (Coming Soon)</Button>
                                </Card>
                            </div>
                        </ScrollArea>
                    </TabsContent>
                    <TabsContent value={'Learn English'} className="flex-1 overflow-y-auto">
                        <ScrollArea className="h-full">
                            <div className="max-w-4xl mx-auto space-y-8 p-4 md:p-8">
                                <Card className="bg-muted/50 border-primary/20">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2"><Languages /> Learn English with Voz</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">
                                            Welcome to your personal English learning space! Start with the beginner's vocabulary quiz and track your progress. More lessons and games are coming soon!
                                        </p>
                                    </CardContent>
                                </Card>
                                
                                <div className="grid md:grid-cols-2 gap-8 items-start">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Beginner Vocabulary Quiz</CardTitle>
                                            <CardDescription>Test your knowledge of common English words. Earn XP and unlock badges!</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <EnglishQuiz quizId="english-vocab-beginner" />
                                        </CardContent>
                                    </Card>
                                    <WordOfTheDay />
                                </div>
                            </div>
                        </ScrollArea>
                    </TabsContent>
                </Tabs>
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
