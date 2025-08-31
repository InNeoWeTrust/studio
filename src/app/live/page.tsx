
"use client";

import { useState, useRef, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import {
    Alert,
    AlertDescription,
    AlertTitle,
} from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import {
  Radio,
  Video,
  Settings,
  Shield,
  CircleUserRound,
  MessageCircle,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  X,
  ArrowLeft
} from "lucide-react";
import { ALERT_CATEGORIES } from "@/lib/data";
import Link from "next/link";
import { AppHeader } from "@/components/app-header";

export default function LivePage() {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isConfiguringStream, setIsConfiguringStream] = useState(false);
  const [streamTitle, setStreamTitle] = useState("");
  const [streamCategory, setStreamCategory] = useState<string>("");

  useEffect(() => {
    const getCameraPermission = async () => {
      if (typeof window !== 'undefined' && navigator.mediaDevices) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
          setHasCameraPermission(true);

          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error("Error accessing camera:", error);
          setHasCameraPermission(false);
          toast({
            variant: "destructive",
            title: "Camera Access Denied",
            description: "Please enable camera and microphone permissions in your browser settings to go live.",
          });
        }
      } else {
        setHasCameraPermission(false);
        toast({
            variant: "destructive",
            title: "Device Not Supported",
            description: "Live streaming is not supported on this device or browser.",
          });
      }
    };

    getCameraPermission();
    
    return () => {
        // Stop stream when component unmounts
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast]);

  const handleStartStreaming = () => {
     if (!streamTitle || !streamCategory) {
       toast({ variant: "destructive", title: "Missing Information", description: "Please provide a title and category before going live." });
       return;
     }
    // Logic to start streaming
    setIsStreaming(true);
    setIsConfiguringStream(false);
    toast({ title: "You are now live!", description: "Your broadcast has started." });
  }

  const handleStopStreaming = () => {
    // Logic to stop streaming
    setIsStreaming(false);
    toast({ title: "Stream Ended", description: "Your live broadcast has ended." });
  };

  return (
    <div className="flex flex-col h-screen bg-black text-white">
        {/* Header */}
        <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 bg-gradient-to-b from-black/70 to-transparent">
             <Button variant="ghost" size="icon" asChild className="text-white hover:bg-white/20 hover:text-white">
                <Link href="/">
                    <ArrowLeft />
                </Link>
            </Button>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50">
                <Radio className={`size-4 ${isStreaming ? 'text-red-500 animate-pulse' : 'text-gray-400'}`} />
                <span className="text-sm font-medium">{isStreaming ? "LIVE" : "OFFLINE"}</span>
            </div>
            <Dialog>
                <DialogTrigger asChild>
                     <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white">
                        <Settings />
                    </Button>
                </DialogTrigger>
                <DialogContent className="text-foreground">
                    <DialogHeader>
                        <DialogTitle>Stream Settings</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6 py-4">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="anonymous-mode" className="flex items-center gap-2"><CircleUserRound className="size-5" /> Anonymous Mode</Label>
                            <Switch id="anonymous-mode" />
                        </div>
                         <div className="flex items-center justify-between">
                            <Label htmlFor="face-blur" className="flex items-center gap-2"><Shield className="size-5" /> Blur Faces</Label>
                            <Switch id="face-blur" defaultChecked/>
                        </div>
                         <div className="flex items-center justify-between">
                            <Label htmlFor="trusted-circle" className="flex items-center gap-2"><Shield className="size-5" /> Trusted Circle Only</Label>
                            <Switch id="trusted-circle" />
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </header>

        {/* Video Player */}
        <main className="relative flex-1 flex items-center justify-center overflow-hidden">
            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
            {hasCameraPermission === false && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                    <Card className="max-w-sm m-4">
                        <CardHeader>
                            <CardTitle>Camera Access Required</CardTitle>
                            <CardDescription>
                                To start a live broadcast, Voz needs access to your camera and microphone. Please update your browser permissions.
                            </CardDescription>
                        </CardHeader>
                        <CardFooter>
                             <Button className="w-full" onClick={() => window.location.reload()}>Retry Permissions</Button>
                        </CardFooter>
                    </Card>
                </div>
            )}
        </main>
        
        {/* Footer Controls */}
        <footer className="absolute bottom-0 left-0 right-0 z-20 p-4 bg-gradient-to-t from-black/70 to-transparent">
             {!isStreaming && !isConfiguringStream && (
                 <Button size="lg" className="w-full max-w-md mx-auto" onClick={() => setIsConfiguringStream(true)} disabled={hasCameraPermission === false}>
                    <Video className="mr-2" /> Go Live
                </Button>
             )}

             {isConfiguringStream && (
                <Card className="w-full max-w-md mx-auto bg-background/80 backdrop-blur-md">
                    <CardHeader>
                        <CardTitle>Broadcast Details</CardTitle>
                        <CardDescription>What are you filming?</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input id="title" placeholder="e.g., 'ICE vans spotted downtown'" value={streamTitle} onChange={(e) => setStreamTitle(e.target.value)} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <Select onValueChange={setStreamCategory}>
                                <SelectTrigger id="category">
                                    <SelectValue placeholder="Select an alert category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {ALERT_CATEGORIES.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                    <CardFooter className="flex gap-2">
                         <Button size="lg" variant="outline" className="w-full" onClick={() => setIsConfiguringStream(false)}>
                            Cancel
                        </Button>
                        <Button size="lg" className="w-full" onClick={handleStartStreaming} disabled={hasCameraPermission === false}>
                            <Radio className="mr-2" /> Start Streaming
                        </Button>
                    </CardFooter>
                </Card>
            )}

            {isStreaming && (
                <div className="flex items-center justify-between">
                    {/* Viewer interaction elements would go here */}
                    <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="bg-black/50 text-white hover:bg-white/20 hover:text-white rounded-full"><AlertTriangle /></Button>
                        <Button variant="ghost" size="icon" className="bg-black/50 text-white hover:bg-white/20 hover:text-white rounded-full"><CheckCircle /></Button>
                        <Button variant="ghost" size="icon" className="bg-black/50 text-white hover:bg-white/20 hover:text-white rounded-full"><HelpCircle /></Button>
                    </div>
                     <Button size="lg" variant="destructive" onClick={handleStopStreaming}>
                        <Radio className="mr-2 size-5 animate-pulse" /> Stop Stream
                    </Button>
                     <Button variant="ghost" size="icon" className="bg-black/50 text-white hover:bg-white/20 hover:text-white rounded-full"><MessageCircle /></Button>
                </div>
            )}
        </footer>
    </div>
  );
}
