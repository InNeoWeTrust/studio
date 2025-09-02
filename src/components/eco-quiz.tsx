
"use client";

import { useState, useEffect } from 'react';
import { getQuiz, type Quiz } from '@/lib/quiz-service';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle, XCircle, Award, RotateCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';

export function EcoQuiz() {
    const [quiz, setQuiz] = useState<Quiz | null>(null);
    const [loading, setLoading] = useState(true);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);

    useEffect(() => {
        const fetchQuiz = async () => {
            setLoading(true);
            // In a real app, you might fetch a different quiz ID
            const dailyQuiz = await getQuiz('daily_quiz');
            setQuiz(dailyQuiz);
            setLoading(false);
        };
        fetchQuiz();
    }, []);

    const handleAnswerSubmit = () => {
        if (selectedAnswer === null || !quiz) return;
        
        const isCorrect = selectedAnswer === quiz.questions[currentQuestionIndex].answerIndex;
        if (isCorrect) {
            setScore(prev => prev + 1);
        }
        setShowResult(true);
    };

    const handleNextQuestion = () => {
        setShowResult(false);
        setSelectedAnswer(null);
        setCurrentQuestionIndex(prev => prev + 1);
    };

    const handleRestartQuiz = () => {
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setScore(0);
    }

    if (loading) {
        return <QuizSkeleton />;
    }

    if (!quiz) {
        return <p>Could not load the quiz. Please try again later.</p>;
    }

    const isQuizFinished = currentQuestionIndex >= quiz.questions.length;
    
    if (isQuizFinished) {
        return (
            <div className="text-center p-8">
                <Award className="size-16 mx-auto text-yellow-500 mb-4" />
                <h3 className="text-2xl font-bold">Quiz Complete!</h3>
                <p className="text-muted-foreground mt-2">You scored {score} out of {quiz.questions.length}.</p>
                <Button onClick={handleRestartQuiz} className="mt-6">
                    <RotateCw className="mr-2"/>
                    Play Again
                </Button>
            </div>
        )
    }

    const currentQuestion = quiz.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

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
                    <RadioGroup 
                        value={selectedAnswer !== null ? String(selectedAnswer) : undefined}
                        onValueChange={(value) => setSelectedAnswer(Number(value))}
                        disabled={showResult}
                    >
                        {currentQuestion.choices.map((choice, index) => {
                             const isCorrect = index === currentQuestion.answerIndex;
                             const isSelected = index === selectedAnswer;
                             
                             return (
                                <Label key={index} htmlFor={`choice-${index}`} className={cn(
                                    "flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-colors",
                                    showResult && isCorrect ? "border-green-500 bg-green-500/10" : "",
                                    showResult && isSelected && !isCorrect ? "border-red-500 bg-red-500/10" : "",
                                    !showResult ? "border-transparent bg-muted hover:bg-muted/80" : ""
                                )}>
                                    <RadioGroupItem value={String(index)} id={`choice-${index}`} />
                                    <span>{choice}</span>
                                    {showResult && isCorrect && <CheckCircle className="ml-auto size-5 text-green-500" />}
                                    {showResult && isSelected && !isCorrect && <XCircle className="ml-auto size-5 text-red-500" />}
                                </Label>
                             )
                        })}
                    </RadioGroup>

                    {showResult && (
                         <div className="p-4 rounded-lg bg-background border">
                            <h4 className="font-semibold text-primary mb-1">Explanation</h4>
                            <p className="text-sm text-muted-foreground">{currentQuestion.explain}</p>
                        </div>
                    )}
                    
                    <div className="flex justify-end">
                        {showResult ? (
                            <Button onClick={handleNextQuestion}>Next Question</Button>
                        ) : (
                            <Button onClick={handleAnswerSubmit} disabled={selectedAnswer === null}>
                                Submit Answer
                            </Button>
                        )}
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
