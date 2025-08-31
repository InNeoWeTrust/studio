
"use client";

import Link from 'next/link';
import { ArrowLeft, BookOpen, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LessonCard } from '@/components/lesson-card';
import { MOCK_LESSONS, type LessonTopic } from '@/lib/lessons-data';
import { Progress } from '@/components/ui/progress';

export default function LearnPage() {
    // This state would eventually come from a user's profile in Firestore
    const userProgress = {
        'prompt-engineering': 50,
        'vibe-coding': 25,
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
                    <CardTitle>Welcome!</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        Voz has curated essential lessons to help you learn how to use AI effectively. By the end of these lessons, you’ll have an intermediate understanding of Prompt Engineering, Vibe Coding, and Computer Programming.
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
                 <div className="grid md:grid-cols-3 gap-6">
                    {MOCK_LESSONS.map(lesson => (
                        <LessonCard key={lesson.id} lesson={lesson} progress={userProgress[lesson.id as keyof typeof userProgress] || 0} />
                    ))}
                </div>
            </div>
            
            <Card className="text-center p-8 bg-gradient-to-br from-primary/80 to-accent/80 text-primary-foreground">
                <div className="flex justify-center mb-4">
                    <CheckCircle className="size-12" />
                </div>
                <h3 className="text-2xl font-bold">You're on Your Way!</h3>
                <p className="mt-2 text-primary-foreground/80">
                    Complete all lessons to unlock your achievement badge.
                </p>
                 <p className="mt-2 text-xs text-primary-foreground/60">
                    Congratulations! You now have an intermediate understanding of Prompt Engineering, Vibe Coding, and Computer Programming.
                </p>
                <Button variant="secondary" className="mt-6" disabled>
                    Share Your Achievement (Coming Soon)
                </Button>
            </Card>
        </div>
      </main>
    </div>
  );
}
