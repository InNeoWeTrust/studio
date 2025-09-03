
"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, Award, RotateCw, Sparkles, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp, runTransaction, collection, getDocs } from "firebase/firestore";
import { useAuth } from "@/hooks/use-auth";
import type { EnglishQuiz as EnglishQuizType, EnglishQuestion } from '@/lib/quiz-service';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

function shuffle(array: any[]) {
    let currentIndex = array.length,  randomIndex;
  
    // While there remain elements to shuffle.
    while (currentIndex > 0) {
  
      // Pick a remaining element.
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
  
      // And swap it with the current element.
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex], array[currentIndex]];
    }
  
    return array;
}

export function EnglishQuiz({ quizId = "english-vocab-beginner" }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  
  const [quizInfo, setQuizInfo] = useState<EnglishQuizType | null>(null);
  const [allWords, setAllWords] = useState<string[]>([]);
  const [questions, setQuestions] = useState<EnglishQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [consecutiveCorrect, setConsecutiveCorrect] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [xpSummary, setXpSummary] = useState({ base: 0, bonus: 0, newBadges: [] as string[] });
  const [userProfile, setUserProfile] = useState({ xp: 0, level: 1, badges: [] as string[] });


  const generateQuestions = useCallback((vocab: Record<string, string[]>, words: string[]) => {
    if (words.length === 0) {
      setQuestions([]);
      return;
    }
    const categories = Object.keys(vocab);
    const shuffledWords = shuffle([...words]).slice(0, 10);

    const generatedQuestions: EnglishQuestion[] = shuffledWords.map((word, index) => {
        // Find the correct category for the word
        const correctCategory = categories.find(cat => vocab[cat].includes(word));

        // Get 3 other random categories
        const otherCategories = shuffle(categories.filter(cat => cat !== correctCategory)).slice(0, 3);
        
        const options = shuffle([...otherCategories, correctCategory!]);

        return {
            id: `q-${index}`,
            question: `Which category does the word "${word}" belong to?`,
            options: options,
            answer: correctCategory!,
        };
    });

    setQuestions(generatedQuestions);
  }, []);

  const fetchQuizAndUser = useCallback(async () => {
    if (!user) {
        setLoading(false);
        return;
    }
    setLoading(true);
    try {
        const db = getFirestore();
        const quizRef = doc(db, "quizzes", quizId);
        const vocabCollectionRef = collection(db, 'vocabulary');
        const userRef = doc(db, "users", user.uid);
        
        const [quizSnap, vocabSnap, userSnap] = await Promise.all([
            getDoc(quizRef),
            getDocs(vocabCollectionRef),
            getDoc(userRef),
        ]);

        if (quizSnap.exists()) {
            setQuizInfo(quizSnap.data() as EnglishQuizType);
        }

        if (userSnap.exists()) {
            setUserProfile(userSnap.data() as any);
        } else {
            await setDoc(userRef, { xp: 0, level: 1, badges: [], createdAt: serverTimestamp() });
        }

        const vocabData: Record<string, string[]> = {};
        let allWordsList: string[] = [];
        if (!vocabSnap.empty) {
            vocabSnap.forEach(doc => {
                vocabData[doc.id] = doc.data().words;
                allWordsList = [...allWordsList, ...doc.data().words];
            });
        }
        setAllWords(allWordsList);
        generateQuestions(vocabData, allWordsList);

    } catch (error) {
        console.error("Error fetching data:", error);
        toast({ variant: "destructive", title: "Error", description: "Could not load the quiz or user profile." });
    } finally {
        setLoading(false);
    }
  }, [user, quizId, toast, generateQuestions]);

  useEffect(() => {
    fetchQuizAndUser();
  }, [fetchQuizAndUser]);


  const awardPointsAndBadges = async (earnedXp: number, isCorrect: boolean) => {
    if (!user) return;
    const db = getFirestore();
    const userRef = doc(db, "users", user.uid);

    let newConsecutive = isCorrect ? consecutiveCorrect + 1 : 0;
    setConsecutiveCorrect(newConsecutive);

    const newBadges: string[] = [];
    if (newConsecutive === 5 && !userProfile.badges.includes("Quick Learner")) {
        newBadges.push("Quick Learner");
    }

    setXpSummary(prev => ({ ...prev, base: prev.base + earnedXp }));

    try {
        await runTransaction(db, async (transaction) => {
            const userDoc = await transaction.get(userRef);
            if (!userDoc.exists()) { throw "User document does not exist!"; }
            
            const currentXp = userDoc.data().xp || 0;
            const currentBadges = userDoc.data().badges || [];

            const newXp = currentXp + earnedXp;
            const updatedBadges = Array.from(new Set([...currentBadges, ...newBadges]));

            transaction.update(userRef, { 
                xp: newXp,
                level: Math.floor(newXp / 100) + 1,
                badges: updatedBadges,
                lastQuizTimestamp: serverTimestamp(),
             });

             if (newBadges.length > 0) {
                setXpSummary(prev => ({...prev, newBadges: [...prev.newBadges, ...newBadges]}));
             }
        });
    } catch (e) {
        console.error("Transaction failed: ", e);
    }
  };

  const handleFinishQuiz = async () => {
    if (!user) {
        setIsFinished(true);
        return;
    };
    
    let bonusXp = 50;
    const newBadges = [];

    // Perfect Score badge
    if (score === questions.length && !userProfile.badges.includes("Perfect Score")) {
        newBadges.push("Perfect Score");
    }

    setXpSummary(prev => ({ ...prev, bonus: bonusXp, newBadges: [...prev.newBadges, ...newBadges]}));

    const db = getFirestore();
    const userRef = doc(db, "users", user.uid);
     const leaderboardRef = doc(db, "leaderboards/eco_quiz/scores", user.uid);

    try {
        await runTransaction(db, async (transaction) => {
            const userDoc = await transaction.get(userRef);
            if (!userDoc.exists()) throw "User doc missing!";

            const currentXp = userDoc.data().xp || 0;
            const currentBadges = userDoc.data().badges || [];

            const newXp = currentXp + bonusXp;
            const finalBadges = Array.from(new Set([...currentBadges, ...newBadges]));

            transaction.update(userRef, { 
                xp: newXp,
                level: Math.floor(newXp / 100) + 1,
                badges: finalBadges,
             });

            // Also update leaderboard score
            transaction.set(leaderboardRef, {
                uid: user.uid,
                name: user.displayName || 'Anonymous',
                score: newXp,
                updatedAt: serverTimestamp(),
            }, { merge: true });
        });
    } catch (error) {
        console.error("Error finalizing quiz:", error);
    }

    setIsFinished(true);
  };


  const handleAnswer = (choice: string) => {
    if (selectedChoice !== null) return;

    const correctAnsw = currentQuestion?.answer;
    const isCorrect = choice === correctAnsw;
    
    setSelectedChoice(choice);
    
    if (isCorrect) {
      setScore(s => s + 1);
      awardPointsAndBadges(10, true);
      setFeedback("Correct!");
    } else {
      awardPointsAndBadges(0, false);
      setFeedback(`The correct answer is: ${correctAnsw}`);
    }
    
    setTimeout(() => {
      if (currentQuestionIndex + 1 < questions.length) {
        setCurrentQuestionIndex(i => i + 1);
        setSelectedChoice(null);
        setFeedback(null);
      } else {
        handleFinishQuiz();
      }
    }, 1500);
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedChoice(null);
    setFeedback(null);
    setIsFinished(false);
    setScore(0);
    setConsecutiveCorrect(0);
    setXpSummary({ base: 0, bonus: 0, newBadges: [] });
    fetchQuizAndUser();
  }

  if (loading) return <QuizSkeleton />;
  if (!user) return <p className="p-4 text-center text-muted-foreground">Please log in to play the quiz.</p>;
  if (!quizInfo || questions.length === 0) return <p className="p-4 text-center text-muted-foreground">This quiz is not available. Please try again later.</p>;

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const currentLevelXP = (userProfile.xp + xpSummary.base) % 100;
  const xpForNextLevel = 100 - currentLevelXP;

  if (isFinished) {
    const totalXpGained = xpSummary.base + xpSummary.bonus;
    return (
        <Card className="text-center">
            <CardHeader>
                <Award className="size-16 mx-auto text-yellow-500 mb-4" />
                <CardTitle className="text-2xl">Quiz Complete!</CardTitle>
                <CardDescription>You scored {score} out of {questions.length}.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-muted border">
                    <p className="font-bold text-lg text-primary">+{totalXpGained} XP Gained!</p>
                    <p className="text-sm text-muted-foreground">({xpSummary.base} from answers + {xpSummary.bonus} bonus)</p>
                </div>
                {xpSummary.newBadges.length > 0 && (
                    <div className="p-4 rounded-lg bg-amber-100 dark:bg-amber-900/50 border border-amber-300">
                        <h4 className="font-semibold text-amber-600 dark:text-amber-300 flex items-center justify-center gap-2"><Star className="size-5"/> New Badge Unlocked!</h4>
                        <ul className="mt-2">
                          {xpSummary.newBadges.map(badge => <li key={badge} className="font-medium">{badge}</li>)}
                        </ul>
                    </div>
                )}

                <div className="pt-4">
                    <div className="flex justify-between items-center mb-1 text-sm font-medium">
                        <span className="text-muted-foreground">Level {userProfile.level}</span>
                        <span className="text-muted-foreground">Level {userProfile.level + 1}</span>
                    </div>
                    <Progress value={currentLevelXP} />
                     <p className="text-xs text-muted-foreground mt-1">
                        {userProfile.xp + totalXpGained} XP Total
                    </p>
                </div>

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
        <h3 className="text-lg font-bold mb-1">{quizInfo.title}</h3>
        <div className="flex items-center gap-4 mb-4">
            <Progress value={progress} className="w-full" />
            <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                {currentQuestionIndex + 1} / {questions.length}
            </span>
        </div>
        
        <Card>
            <CardHeader>
                <CardTitle>{currentQuestion.question}</CardTitle>
                 {currentQuestion.translation && <CardDescription>({currentQuestion.translation})</CardDescription>}
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    {currentQuestion.options.map((choice, index) => {
                         const isCorrect = choice === currentQuestion.answer;
                         const isSelected = choice === selectedChoice;
                         return (
                            <Button 
                                key={index} 
                                variant="outline"
                                className={cn(
                                    "w-full justify-start h-auto p-3 text-left",
                                    selectedChoice !== null && isCorrect && isSelected && "bg-green-100 dark:bg-green-900 border-green-500",
                                    selectedChoice !== null && !isCorrect && isSelected && "bg-red-100 dark:bg-red-900 border-red-500",
                                )}
                                onClick={() => handleAnswer(choice)}
                                disabled={selectedChoice !== null}
                            >
                                {choice}
                                {selectedChoice !== null && isCorrect && isSelected && <CheckCircle className="ml-auto size-5 text-green-500" />}
                                {selectedChoice !== null && !isCorrect && isSelected && <XCircle className="ml-auto size-5 text-red-500" />}
                            </Button>
                         )
                    })}
                </div>

                {feedback && (
                     <div className={cn("p-3 rounded-lg border flex items-center gap-2", selectedChoice === currentQuestion.answer ? "bg-green-100 dark:bg-green-900/30" : "bg-red-100 dark:bg-red-900/30")}>
                        <Sparkles className="size-5 text-primary" />
                        <p className="text-sm text-foreground">{feedback}</p>
                    </div>
                )}
                
                <div className="flex justify-between pt-2">
                    <p className="text-sm font-bold">XP: {userProfile.xp + xpSummary.base}</p>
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

    