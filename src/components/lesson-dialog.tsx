
"use client";

import { useState } from 'react';
import type { Lesson } from '@/lib/lessons-data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { cn } from '@/lib/utils';
import { Progress } from './ui/progress';
import { CheckCircle, XCircle } from 'lucide-react';

interface LessonDialogProps {
  lesson: Lesson;
  onClose: () => void;
  onComplete: (lessonId: string) => void;
}

export function LessonDialog({ lesson, onClose, onComplete }: LessonDialogProps) {
    const [step, setStep] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);

    const totalSteps = 2; // Intro + Quiz

    const handleCheckAnswer = () => {
        if (!lesson.content || lesson.content.type !== 'quiz') return;
        const correctAnswer = lesson.content.questions[0].answer;
        const correct = selectedAnswer === correctAnswer;
        setIsAnswerCorrect(correct);
    };

    const handleNext = () => {
        if (step < totalSteps) {
            setStep(prev => prev + 1);
            setSelectedAnswer(null);
            setIsAnswerCorrect(null);
        }
    };

    const handleFinish = () => {
        onComplete(lesson.id);
    }
    
    const progress = ((step + 1) / (totalSteps + 1)) * 100;

    return (
    <Dialog open={true} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{lesson.title}</DialogTitle>
          <Progress value={progress} className="mt-2" />
        </DialogHeader>
        
        <div className="py-4">
            {step === 0 && (
                 <div className="space-y-4">
                    <h3 className="font-semibold">What is Artificial Intelligence?</h3>
                    <p className="text-muted-foreground">
                        Artificial Intelligence (AI) is a field of computer science that aims to create machines capable of performing tasks that typically require human intelligence. This includes learning, reasoning, problem-solving, and understanding language.
                    </p>
                    <p className="text-muted-foreground">
                        Think of it like teaching a computer to think. Instead of just following simple instructions, AI can analyze information, recognize patterns, and make decisions.
                    </p>
                </div>
            )}

            {step === 1 && lesson.content?.type === 'quiz' && (
                <div className="space-y-4">
                    <h3 className="font-semibold">{lesson.content.questions[0].question}</h3>
                    <RadioGroup value={selectedAnswer ?? ''} onValueChange={setSelectedAnswer} disabled={isAnswerCorrect !== null}>
                        {lesson.content.questions[0].options.map(option => (
                             <div key={option} className="flex items-center space-x-2">
                                <RadioGroupItem value={option} id={option} />
                                <Label htmlFor={option}>{option}</Label>
                            </div>
                        ))}
                    </RadioGroup>

                    {isAnswerCorrect !== null && (
                         <div className={cn(
                            "flex items-center gap-2 p-3 rounded-md",
                            isAnswerCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        )}>
                            {isAnswerCorrect ? <CheckCircle className="size-5" /> : <XCircle className="size-5" />}
                            <p className="font-semibold">
                                {isAnswerCorrect ? "Correct! Self-driving cars use AI to navigate." : "Not quite. A calculator follows simple rules, but AI makes complex decisions."}
                            </p>
                         </div>
                    )}
                </div>
            )}

             {step === 2 && (
                 <div className="text-center space-y-4 py-8">
                    <CheckCircle className="size-16 text-green-500 mx-auto animate-pulse" />
                    <h3 className="text-2xl font-bold">Lesson Complete!</h3>
                    <p className="text-muted-foreground">Great job! You've learned the basics of what AI is.</p>
                </div>
            )}
        </div>

        <DialogFooter>
            {step === 0 && <Button onClick={handleNext}>Next: Quick Quiz</Button>}
            {step === 1 && (
                <>
                    {isAnswerCorrect === null ? (
                        <Button onClick={handleCheckAnswer} disabled={!selectedAnswer}>Check Answer</Button>
                    ) : (
                         <Button onClick={handleNext}>Continue</Button>
                    )}
                </>
            )}
            {step === 2 && <Button onClick={handleFinish}>Finish</Button>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
