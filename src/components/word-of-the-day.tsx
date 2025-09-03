
"use client";

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from './ui/skeleton';
import { Volume2, Share2 } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { ShareButton } from './share-button';

// Enhanced vocabulary list with definitions, examples, and image hints.
const FALLBACK_VOCAB = [
    { word: "Community", definition: "A group of people living in the same place or having a particular characteristic in common.", example: "The local community organized a park cleanup.", imageUrl: "https://picsum.photos/seed/community/400/300", imageHint: "community group" },
    { word: "Advocate", definition: "A person who publicly supports or recommends a particular cause or policy.", example: "She is a strong advocate for immigrant rights.", imageUrl: "https://picsum.photos/seed/advocate/400/300", imageHint: "person speaking" },
    { word: "Resilience", definition: "The capacity to recover quickly from difficulties; toughness.", example: "The community showed great resilience after the storm.", imageUrl: "https://picsum.photos/seed/resilience/400/300", imageHint: "strong tree" },
    { word: "Solidarity", definition: "Unity or agreement of feeling or action, especially among individuals with a common interest.", example: "The protest was an act of solidarity with the workers.", imageUrl: "https://picsum.photos/seed/solidarity/400/300", imageHint: "hands together" },
    { word: "Empower", definition: "To give someone the authority or power to do something; to make someone stronger and more confident.", example: "The workshops aim to empower local entrepreneurs.", imageUrl: "https://picsum.photos/seed/empower/400/300", imageHint: "person reaching" },
    { word: "Justice", definition: "Just behavior or treatment; the quality of being fair and reasonable.", example: "They are fighting for social justice for all.", imageUrl: "https://picsum.photos/seed/justice/400/300", imageHint: "balancing scales" },
    { word: "Dialogue", definition: "A conversation between two or more people as a feature of a book, play, or film.", example: "Open dialogue is essential for understanding.", imageUrl: "https://picsum.photos/seed/dialogue/400/300", imageHint: "people talking" },
];

type WordEntry = {
    word: string;
    definition: string;
    example: string;
    imageUrl: string;
    imageHint: string;
};

export function WordOfTheDay() {
    const [wordEntry, setWordEntry] = useState<WordEntry | null>(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const fetchWord = useCallback(() => {
        setLoading(true);
        try {
            const today = new Date().toDateString();
            const storedWord = localStorage.getItem('wordOfDay');
            const storedDate = localStorage.getItem('wordOfDayDate');

            if (storedWord && storedDate === today) {
                setWordEntry(JSON.parse(storedWord));
            } else {
                const randomEntry = FALLBACK_VOCAB[Math.floor(Math.random() * FALLBACK_VOCAB.length)];
                setWordEntry(randomEntry);

                localStorage.setItem('wordOfDay', JSON.stringify(randomEntry));
                localStorage.setItem('wordOfDayDate', today);
            }
        } catch (error) {
            console.error("Error handling word of the day:", error);
            setWordEntry(FALLBACK_VOCAB[0]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchWord();
    }, [fetchWord]);
    
    const handlePronunciation = () => {
        if (!wordEntry) return;
        try {
            const utterance = new SpeechSynthesisUtterance(wordEntry.word);
            utterance.lang = 'en-US';
            window.speechSynthesis.speak(utterance);
        } catch (error) {
            console.error("Text-to-speech error:", error);
            toast({
                variant: "destructive",
                title: "Pronunciation failed",
                description: "Your browser may not support this feature."
            });
        }
    };


    if (loading) {
        return (
             <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-2 gap-6 items-center">
                        <div className="space-y-4">
                            <Skeleton className="h-10 w-3/4" />
                             <div className="space-y-2">
                                <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-4 w-full" />
                            </div>
                             <div className="space-y-2">
                                 <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-4 w-full" />
                            </div>
                           <div className="flex gap-2 pt-4">
                                <Skeleton className="h-10 w-32" />
                                <Skeleton className="h-10 w-24" />
                            </div>
                        </div>
                        <Skeleton className="w-full aspect-video rounded-lg" />
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Word of the Day</CardTitle>
                <CardDescription>Expand your vocabulary one word at a time.</CardDescription>
            </CardHeader>
            <CardContent>
                {wordEntry ? (
                    <div className="grid md:grid-cols-2 gap-6 items-center">
                        <div className="space-y-4">
                            <h3 className="text-3xl font-bold text-primary capitalize">{wordEntry.word}</h3>
                            <div>
                                <p className="font-semibold">Definition:</p>
                                <p className="text-muted-foreground">{wordEntry.definition}</p>
                            </div>
                            <div>
                                <p className="font-semibold">Example:</p>
                                <p className="text-muted-foreground italic">"{wordEntry.example}"</p>
                            </div>
                            <div className="flex gap-2 pt-4">
                                <Button onClick={handlePronunciation}>
                                    <Volume2 className="mr-2" />
                                    Pronounce
                                </Button>
                                <ShareButton 
                                    title={`Voz Word of the Day: ${wordEntry.word}`}
                                    text={`Today's word is "${wordEntry.word}". Learn English with Voz!`}
                                    url={typeof window !== 'undefined' ? window.location.href : ''}
                                    variant="outline"
                                >
                                    <Share2 className="mr-2"/>
                                    Share
                                </ShareButton>
                            </div>
                        </div>
                        <div className="relative aspect-video rounded-lg overflow-hidden">
                             {wordEntry.imageUrl && (
                                <Image 
                                    src={wordEntry.imageUrl}
                                    alt={wordEntry.word}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={wordEntry.imageHint}
                                />
                             )}
                        </div>
                    </div>
                ) : (
                    <p className="text-muted-foreground">No word available today. Please check back later.</p>
                )}
            </CardContent>
        </Card>
    );
}
