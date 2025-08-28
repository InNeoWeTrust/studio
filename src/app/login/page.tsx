
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/icons";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const { user, signInAnonymously, loading, signUpWithEmail, signInWithEmail } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);


  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);


  const handleAnonymousSignIn = async () => {
    try {
      await signInAnonymously();
      toast({
        title: "Signed In",
        description: "You are signed in anonymously.",
      });
      router.push("/");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Sign In Failed",
        description: "Could not sign in anonymously. Please try again.",
      });
      console.error("Anonymous sign-in error:", error);
    }
  };
  
  const handleGoogleSignIn = () => {
     toast({ variant: "destructive", title: "Not Implemented", description: "Google Sign-In is not yet available."});
  }

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isSignUp) {
        await signUpWithEmail(email, password);
        toast({
          title: "Account Created",
          description: "You have been successfully signed up.",
        });
      } else {
        await signInWithEmail(email, password);
        toast({
          title: "Signed In",
          description: "You have been successfully signed in.",
        });
      }
      router.push("/");
    } catch (error: any) {
        toast({
            variant: "destructive",
            title: isSignUp ? "Sign Up Failed" : "Sign In Failed",
            description: error.message || "An unexpected error occurred.",
        });
        console.error("Email auth error:", error);
    }
  }


  if (loading || user) {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-background">
             <Logo className="size-24 animate-pulse" />
        </div>
    )
  }


  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4">
                 <Logo className="size-20" />
            </div>
          <CardTitle className="text-2xl font-bold">Welcome to Voz</CardTitle>
          <CardDescription>
            Your voice. Your safety. Our community.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Button
              className="w-full"
              size="lg"
              onClick={handleAnonymousSignIn}
            >
              Continue Anonymously
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or sign in with
                </span>
              </div>
            </div>
            <Tabs defaultValue="email">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="email">Email</TabsTrigger>
                    <TabsTrigger value="google" onClick={handleGoogleSignIn}>Google</TabsTrigger>
                </TabsList>
                <TabsContent value="email">
                    <form onSubmit={handleEmailAuth} className="space-y-4 pt-4">
                         <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                        </div>
                        <Button type="submit" className="w-full">
                            {isSignUp ? "Create Account" : "Sign In"}
                        </Button>
                         <p className="text-center text-sm text-muted-foreground">
                            {isSignUp ? "Already have an account?" : "Don't have an account?"}{' '}
                            <Button variant="link" type="button" onClick={() => setIsSignUp(!isSignUp)} className="p-0 h-auto">
                                {isSignUp ? "Sign In" : "Sign Up"}
                            </Button>
                        </p>
                    </form>
                </TabsContent>
            </Tabs>
          </div>
        </CardContent>
        <CardFooter className="flex-col items-center justify-center text-xs">
            <p className="text-muted-foreground">
                By continuing, you agree to our Terms of Service.
            </p>
        </CardFooter>
      </Card>
    </div>
  );
}
