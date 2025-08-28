
"use client";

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
import { useEffect } from "react";

export default function LoginPage() {
  const { user, signInAnonymously, loading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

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
  
  // Placeholder functions for other sign-in methods
  const handleGoogleSignIn = () => {
     toast({ variant: "destructive", title: "Not Implemented", description: "Google Sign-In is not yet available."});
  }

  const handleEmailSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ variant: "destructive", title: "Not Implemented", description: "Email Sign-In is not yet available."});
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
                    <form onSubmit={handleEmailSignIn} className="space-y-4 pt-4">
                         <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" placeholder="m@example.com" required />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input id="password" type="password" required />
                        </div>
                        <Button type="submit" className="w-full">Sign In</Button>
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
