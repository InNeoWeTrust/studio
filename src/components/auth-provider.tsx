
"use client";

import { createContext, useState, useEffect, ReactNode } from "react";
import { onAuthStateChanged, signInAnonymously, signOut, type User, createUserWithEmailAndPassword, signInWithEmailAndPassword, type Auth } from "firebase/auth";
import { getAuth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInAnonymously: () => Promise<void>;
  signUpWithEmail: (email: string, pass: string) => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [auth, setAuth] = useState<Auth | null>(null);
  const router = useRouter();


  useEffect(() => {
    const authInstance = getAuth();
    setAuth(authInstance);

    const unsubscribe = onAuthStateChanged(authInstance, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleSignInAnonymously = async () => {
    if (!auth) return;
    try {
      await signInAnonymously(auth);
    } catch (error) {
      console.error("Error signing in anonymously:", error);
      throw error;
    }
  };

  const handleSignUpWithEmail = async (email: string, pass: string) => {
    if (!auth) return;
    try {
        await createUserWithEmailAndPassword(auth, email, pass);
    } catch (error) {
        console.error("Error signing up with email:", error);
        throw error;
    }
  }

  const handleSignInWithEmail = async (email: string, pass: string) => {
    if (!auth) return;
    try {
        await signInWithEmailAndPassword(auth, email, pass);
    } catch (error) {
        console.error("Error signing in with email:", error);
        throw error;
    }
  }


  const handleSignOut = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
    } catch (error) {
        console.error("Error signing out:", error);
        throw error;
    }
  };

  const value = {
    user,
    loading,
    signInAnonymously: handleSignInAnonymously,
    signUpWithEmail: handleSignUpWithEmail,
    signInWithEmail: handleSignInWithEmail,
    signOut: handleSignOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
