
"use client";

import { useEffect, useState } from "react";
import { getFirestore, doc, getDoc, setDoc, serverTimestamp, Timestamp } from "firebase/firestore";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export function VirtualTree() {
  const { user } = useAuth();
  const db = getFirestore();
  const { toast } = useToast();
  const router = useRouter();
  
  const [state, setState] = useState({
    streak: 0,
    stage: 1,
    lastWatered: null as Timestamp | null,
  });
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
        setLoading(false);
        return;
    };
    
    const ref = doc(db, "users", user.uid, "game_state", "virtual_tree");
    
    const fetchState = async () => {
        const snap = await getDoc(ref);
        if (snap.exists()) {
            setState(snap.data() as typeof state);
        }
        setLoading(false);
    };

    fetchState();
  }, [user, db]);

  const handleWaterTree = async () => {
    if (!user) {
        toast({
            title: "Log in to track your progress!",
            description: "Create an account to save your virtual tree and build your streak.",
            action: <Button onClick={() => router.push('/login')}>Log In</Button>
        });
        return;
    };
    const ref = doc(db, "users", user.uid, "game_state", "virtual_tree");
    const now = Timestamp.now();
    let streak = state.streak;
    
    const last = state.lastWatered?.toDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (last && last.toDateString() === today.toDateString()) {
        toast({ title: "Already watered today!", description: "You've already logged your eco-action for today. Come back tomorrow!"});
        return;
    }

    streak += 1;

    const stage = Math.min(5, 1 + Math.floor(streak / 3));
    const data = { streak, stage, lastWatered: now, updatedAt: serverTimestamp() };
    
    await setDoc(ref, data, { merge: true });
    setState(data as any);
    toast({ title: "Tree Watered!", description: `You're on a ${streak}-day streak!` });
  };

  const stageEmoji = ["🌱", "🌿", "🌳", "🌳✨", "🌳🌟", "🌳🏆"][state.stage] || "🌱";

  if (loading) {
    return <p>Loading your tree...</p>;
  }

  return (
    <Card className="text-center p-6 max-w-sm w-full">
      <CardContent className="p-0">
        <div className="text-6xl mb-4" aria-label="virtual tree">{stageEmoji}</div>
        <p className="mb-2 font-semibold">Streak: <b className="text-primary">{state.streak}</b> days</p>
        <Button onClick={handleWaterTree}>
          Water your tree (log eco action)
        </Button>
        <p className="text-sm text-muted-foreground mt-3">Log one action per day to grow your tree and build your streak.</p>
      </CardContent>
    </Card>
  );
}
