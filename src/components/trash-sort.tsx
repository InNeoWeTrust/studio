
"use client";

import { useState, type DragEvent } from "react";
import { getFirestore, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Recycle, Leaf, Trash2, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

const ITEMS = [
  { id: "banana", name: "Banana Peel", bin: "COMPOST" },
  { id: "bottle", name: "Plastic Bottle", bin: "RECYCLE" },
  { id: "napkin", name: "Greasy Napkin", bin: "LANDFILL" },
  { id: "paper", name: "Clean Paper", bin: "RECYCLE" },
  { id: "can", name: "Aluminum Can", bin: "RECYCLE" },
  { id: "eggshells", name: "Eggshells", bin: "COMPOST" },
  { id: "chips", name: "Chip Bag", bin: "LANDFILL" },
  { id: "newspaper", name: "Newspaper", bin: "RECYCLE" },
];

const BINS = [
    { name: "RECYCLE", icon: <Recycle className="size-8" />, color: "text-blue-500" },
    { name: "COMPOST", icon: <Leaf className="size-8" />, color: "text-green-500" },
    { name: "LANDFILL", icon: <Trash2 className="size-8" />, color: "text-gray-500" }
];

type BinName = "RECYCLE" | "COMPOST" | "LANDFILL";

export function TrashSort() {
  const [items, setItems] = useState(ITEMS);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState<{text: string; correct: boolean} | null>(null);
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();


  const handleDragStart = (e: DragEvent<HTMLLIElement>, id: string) => {
    e.dataTransfer.setData("text/plain", id);
    setMessage(null);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, bin: BinName) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text");
    const item = items.find((x) => x.id === id);

    if (!item) return;

    const remainingItems = items.filter((x) => x.id !== id);
    setItems(remainingItems);

    if (item.bin === bin) {
      setScore((s) => s + 5);
      setMessage({ text: "Correct!", correct: true });
    } else {
      setMessage({ text: `Oops! ${item.name} goes in ${item.bin}.`, correct: false });
    }

    if (remainingItems.length === 0) {
      saveResult();
    }
  };

  const saveResult = async () => {
    if (!user) {
        toast({
            title: "Anonymous User",
            description: "Log in to save your high score!",
            action: <Button onClick={() => router.push('/login')}>Log In</Button>
        });
        return;
    };
    const db = getFirestore();
    await setDoc(doc(db, "users", user.uid, "game_state", "trash_sort"), {
      score, finishedAt: serverTimestamp(),
    }, { merge: true });
    toast({ title: "Score Saved!", description: "Your sorting score has been saved."});
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };
  
  const isFinished = items.length === 0;

  return (
     <Card>
        <CardHeader>
          <CardTitle>Trash Sorting Challenge</CardTitle>
          <CardDescription>Drag and drop the items into the correct bins to score points.</CardDescription>
        </CardHeader>
        <CardContent className="grid lg:grid-cols-2 gap-6">
          <div className="p-4 border rounded-xl bg-muted/50 h-fit">
            <h4 className="font-semibold mb-3 text-center">Items to Sort</h4>
            {isFinished ? (
                 <div className="text-center p-8">
                    <h5 className="text-xl font-bold">All items sorted!</h5>
                    <p className="text-muted-foreground">Your final score is {score}.</p>
                    <button onClick={() => { setItems(ITEMS); setScore(0); setMessage(null); }} className="text-primary text-sm font-semibold hover:underline mt-2">Play Again</button>
                </div>
            ) : (
                <ul className="space-y-2">
                    {items.map((it) => (
                    <li
                        key={it.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, it.id)}
                        className="p-3 rounded-lg border bg-background cursor-move shadow-sm transition-transform hover:scale-105"
                    >
                        {it.name}
                    </li>
                    ))}
                </ul>
            )}
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {BINS.map((b) => (
                <div
                    key={b.name}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, b.name as BinName)}
                    className={cn(
                        "h-36 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2",
                        b.color
                    )}
                    aria-label={`Drop items to ${b.name}`}
                >
                    {b.icon}
                    <span className="font-bold text-sm uppercase">{b.name}</span>
                </div>
                ))}
            </div>
            <div className="h-10 text-center flex items-center justify-center">
                {message && (
                    <Badge variant={message.correct ? "default" : "destructive"} className="text-sm">
                        {message.correct ? <CheckCircle className="size-4 mr-2"/> : <XCircle className="size-4 mr-2"/>}
                        {message.text}
                    </Badge>
                )}
            </div>
            <p className="text-center font-bold text-lg">Score: {score}</p>
          </div>
        </CardContent>
    </Card>
  );
}
