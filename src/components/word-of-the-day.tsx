
"use client";

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { Skeleton } from './ui/skeleton';
import { Volume2, Bookmark, Share2 } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { ShareButton } from './share-button';

export function WordOfTheDay() {
    const [word, setWord] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const fetchWord = useCallback(async () => {
        setLoading(true);
        const db = getFirestore();
        try {
            const today = new Date().toDateString();
            const storedWord = localStorage.getItem('wordOfDay');
            const storedDate = localStorage.getItem('wordOfDayDate');

            if (storedWord && storedDate === today) {
                setWord(storedWord);
            } else {
                const vocabCollectionRef = collection(db, 'vocabulary');
                const vocabSnap = await getDocs(vocabCollectionRef);
                
                if (vocabSnap.empty) {
                    setWord(null);
                    // Don't throw an error, just handle the empty state gracefully
                } else {
                    let allWords: string[] = [];
                    vocabSnap.forEach(doc => {
                        allWords = [...allWords, ...doc.data().words];
                    });
    
                    const randomWord = allWords[Math.floor(Math.random() * allWords.length)];
                    setWord(randomWord);
    
                    localStorage.setItem('wordOfDay', randomWord);
                    localStorage.setItem('wordOfDayDate', today);
                }
            }
        } catch (error) {
            console.error("Error fetching word of the day:", error);
            toast({
                variant: 'destructive',
                title: 'Could not fetch word',
                description: 'Please try again later.',
            });
        } finally {
            setLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        fetchWord();
    }, [fetchWord]);
    
    const handlePronunciation = () => {
        if (!word) return;
        try {
            const utterance = new SpeechSynthesisUtterance(word);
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
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-10 w-1/2 mb-4" />
                    <Skeleton className="h-4 w-full" />
                     <Skeleton className="h-4 w-5/6 mt-2" />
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
                {word ? (
                    <div className="space-y-4">
                        <h3 className="text-3xl font-bold text-primary capitalize">{word}</h3>
                        <div>
                            <p className="font-semibold">Definition:</p>
                            <p className="text-muted-foreground">Definitions coming soon!</p>
                        </div>
                        <div>
                            <p className="font-semibold">Example:</p>
                            <p className="text-muted-foreground">Example sentences coming soon!</p>
                        </div>
                        <div className="flex gap-2 pt-4">
                            <Button onClick={handlePronunciation}>
                                <Volume2 className="mr-2" />
                                Pronounce
                            </Button>
                             <ShareButton 
                                title={`Voz Word of the Day: ${word}`}
                                text={`Today's word is "${word}". Learn English with Voz!`}
                                url={typeof window !== 'undefined' ? window.location.href : ''}
                                variant="outline"
                            >
                                <Share2 className="mr-2"/>
                                Share
                             </ShareButton>
                        </div>
                    </div>
                ) : (
                    <p className="text-muted-foreground">No word available today. Please check back later.</p>
                )}
            </CardContent>
        </Card>
    );
}

    