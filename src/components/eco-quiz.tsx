
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, Award, RotateCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp, increment } from "firebase/firestore";
import { useAuth } from "@/hooks/use-auth";
import type { Quiz } from '@/lib/quiz-service';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';


export function EcoQuiz({ quizId = "daily_quiz" }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);

  useEffect(() => {
    let mounted = true;
    const fetchQuiz = async () => {
        if (!user) {
            setLoading(false);
            return;
        }
        setLoading(true);
        const db = getFirestore();
        try {
            const snap = await getDoc(doc(db, "eco_quizzes", quizId));
            if (mounted && snap.exists()) {
                setQuiz(snap.data() as Quiz);
            } else if (mounted) {
                 toast({ variant: "destructive", title: "Quiz not found."});
            }
        } catch (error) {
            console.error("Error fetching quiz:", error);
            if (mounted) {
                toast({ variant: "destructive", title: "Error", description: "Could not load the quiz."});
            }
        } finally {
            if (mounted) {
                setLoading(false);
            }
        }
    };
    if (user) {
      fetchQuiz();
    } else {
        setLoading(false);
    }

    return () => {
        mounted = false;
    }
  }, [user, quizId, toast]);

  const saveResult = async () => {
    if (!user) {
        toast({
            title: "Anonymous User",
            description: "Please log in to save your score and compete on the leaderboard!",
            action: <Button onClick={() => router.push('/login')}>Log In</Button>
        });
        return;
    }
    const db = getFirestore();
    const uid = user.uid;
    const resultRef = doc(db, "users", uid, "game_state", `quiz_${quizId}`);
    const leaderboardRef = doc(db, "leaderboards", "eco_quiz", "scores", uid);

    try {
        await setDoc(resultRef, {
            quizId,
            score,
            finishedAt: serverTimestamp()
        }, { merge: true });

        // This now correctly sets the latest score instead of incrementing.
        await setDoc(leaderboardRef, {
            uid,
            lastScore: score,
            updatedAt: serverTimestamp()
        }, { merge: true });
        toast({ title: "Score Saved!", description: "Your result has been saved to the leaderboard."});
    } catch (error) {
        console.error("Error saving quiz results:", error);
        toast({ variant: "destructive", title: "Save Error", description: "Could not save your score."});
    }
  };


  const handleChoice = (choiceIndex: number) => {
    if (selectedChoice !== null) return; 

    setSelectedChoice(choiceIndex);

    if (quiz && choiceIndex === quiz.questions[currentQuestionIndex].answerIndex) {
      setScore((s) => s + 10);
    }
    
    setTimeout(() => {
      if (quiz && currentQuestionIndex + 1 < quiz.questions.length) {
        setCurrentQuestionIndex(i => i + 1);
        setSelectedChoice(null);
      } else {
        setIsFinished(true);
        saveResult();
      }
    }, 1200);
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedChoice(null);
    setIsFinished(false);
    setScore(0);
  }

  if (loading) return <QuizSkeleton />;
  if (!user) return <p className="p-4 text-center text-muted-foreground">Please log in to play the quiz.</p>;
  if (!quiz) return <p className="p-4 text-center text-muted-foreground">This quiz is not available. Please try again later.</p>;

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  if (isFinished) {
    return (
        <Card>
            <CardContent className="text-center p-8">
                <Award className="size-16 mx-auto text-yellow-500 mb-4" />
                <h3 className="text-2xl font-bold">Quiz Complete!</h3>
                <p className="text-muted-foreground mt-2">You scored {score} out of {quiz.questions.length * 10}.</p>
                <Button onClick={handleRestartQuiz} className="mt-6">
                    <RotateCw className="mr-2"/>
                    Play Again
                </Button>
            </CardContent>
        </Card>
    );
  }

  return (
    <div>
        <h3 className="text-lg font-bold mb-1">{quiz.title}</h3>
        <div className="flex items-center gap-4 mb-4">
            <Progress value={progress} className="w-full" />
            <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                {currentQuestionIndex + 1} / {quiz.questions.length}
            </span>
        </div>
        
        <Card>
            <CardHeader>
                <CardTitle>{currentQuestion.q}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    {currentQuestion.choices.map((choice, index) => {
                         const isCorrect = index === currentQuestion.answerIndex;
                         const isSelected = index === selectedChoice;
                         return (
                            <Button 
                                key={index} 
                                variant="outline"
                                className={cn(
                                    "w-full justify-start h-auto p-3 text-left focus:outline-none focus:ring",
                                    selectedChoice !== null && isCorrect && isSelected && "bg-green-100 dark:bg-green-900 border-green-500",
                                    selectedChoice !== null && !isCorrect && isSelected && "bg-red-100 dark:bg-red-900 border-red-500",
                                )}
                                onClick={() => handleChoice(index)}
                                disabled={selectedChoice !== null}
                            >
                                {choice}
                                {selectedChoice !== null && isCorrect && isSelected && <CheckCircle className="ml-auto size-5 text-green-500" />}
                                {selectedChoice !== null && !isCorrect && isSelected && <XCircle className="ml-auto size-5 text-red-500" />}
                            </Button>
                         )
                    })}
                </div>

                {selectedChoice !== null && (
                     <div className="p-4 rounded-lg bg-muted border">
                        <h4 className="font-semibold text-primary mb-1">💡 Explanation</h4>
                        <p className="text-sm text-muted-foreground">{currentQuestion.explain}</p>
                    </div>
                )}
                
                <div className="flex justify-end pt-2">
                    <p className="text-sm font-bold">Score: {score}</p>
                </div>
            </CardContent>
        </Card>
    </div>
);
}

const QuizSkeleton = () => (
    <div className="space-y-4">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-4 w-full" />
         <Card>
            <CardHeader>
                <Skeleton className="h-6 w-3/4" />
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                 <div className="flex justify-end">
                    <Skeleton className="h-10 w-28" />
                </div>
            </CardContent>
        </Card>
    </div>
);
