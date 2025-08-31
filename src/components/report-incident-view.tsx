
"use client";

import { useState, useRef, useEffect, type FormEvent, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageCircle, Send, Map, Video, Newspaper, Shield, User, AlertTriangle, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { chat } from "@/ai/flows/support-chat-flow";
import { reportIncident, type ReportIncidentInput } from "@/ai/flows/report-incident-flow";
import { type ChatInput } from "@/ai/flows/support-chat";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "./icons";
import { Skeleton } from "./ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { addMessageToConversation, getOrCreateConversation, type Message } from "@/lib/chat-service";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ALERT_CATEGORIES } from "@/lib/data";


const QUICK_REPLIES = [
    { id: "protest", text: "Protest", icon: <Users className="size-4 mr-2" /> },
    { id: "ice", text: "ICE raid", icon: <Shield className="size-4 mr-2" /> },
    { id: "crime", text: "Crime", icon: <AlertTriangle className="size-4 mr-2" /> },
    { id: "other", text: "Other", icon: <MessageCircle className="size-4 mr-2" /> },
];


export default function ReportIncidentView() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [incidentType, setIncidentType] = useState<'Protest' | 'ICE raid' | 'Crime' | 'Other' | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const loadConversation = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    try {
        const conversation = await getOrCreateConversation(user.uid);
        if (conversation) {
            setMessages(conversation.messages);
            setConversationId(conversation.id);
        }
    } catch (error) {
        console.error("Error loading conversation:", error);
        toast({
            variant: "destructive",
            title: "Load Error",
            description: "Could not load your chat history.",
        });
    } finally {
        setIsLoading(false);
    }
  }, [user, toast]);

  useEffect(() => {
    if (user) {
        loadConversation();
    }
  }, [user, loadConversation]);


  const sendMessage = useCallback(async (messageText: string) => {
    if (!messageText.trim() || isLoading || !user || !conversationId) return;

    const userMessage: Message = { role: "user", content: messageText };
    setMessages((prev) => [...prev, userMessage]);
    await addMessageToConversation(conversationId, userMessage);

    setInput("");
    setIsLoading(true);

    try {
        const currentHistory = [...messages, userMessage];
        let result: { response: string };

        if (incidentType) {
            const reportInput: ReportIncidentInput = {
                userId: user.uid,
                message: messageText,
                incidentType: incidentType,
                history: currentHistory.map(({role, content}) => ({role: role === 'model' ? 'model' : 'tool' || 'user', content: content as string})),
            };
            result = await reportIncident(reportInput);

        } else {
            const chatInput: ChatInput = {
                message: messageText,
                history: currentHistory.map(({role, content}) => ({role, content})),
            };
            result = await chat(chatInput);
        }
        
        const modelMessage: Message = { role: "model", content: result.response };
        
        await addMessageToConversation(conversationId, modelMessage);
        setMessages((prev) => [...prev, modelMessage]);

    } catch (error) {
      console.error("Chatbot error:", error);
      toast({
        variant: "destructive",
        title: "Chatbot Error",
        description: "Could not get a response. Please try again.",
      });
      // remove the user message if the bot fails to respond
       setMessages(prev => prev.slice(0, -1));
    } finally {
        setIsLoading(false);
    }
  }, [isLoading, user, conversationId, messages, toast, incidentType]);


  const handleQuickReply = async (text: string) => {
    const selectedType = text as 'Protest' | 'ICE raid' | 'Crime' | 'Other';
    setIncidentType(selectedType);

    const userMessage: Message = { role: "user", content: `I want to report a ${text}.` };
    const botResponse: Message = { role: "model", content: `Understood. I'm ready to take your report about the ${text}. Please describe what is happening in as much detail as you can. Provide the location of the incident.` };
    
    setMessages(prev => [...prev, userMessage, botResponse]);
    if (conversationId) {
        await addMessageToConversation(conversationId, userMessage);
        await addMessageToConversation(conversationId, botResponse);
    }
  }

  const renderWelcomeMessage = () => (
    <div className="flex flex-col items-center text-center p-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl">
            {QUICK_REPLIES.map((reply) => (
                <Button key={reply.id} variant="outline" className="h-24 flex-col gap-2" onClick={() => handleQuickReply(reply.text)}>
                    {reply.icon}
                    <span>{reply.text}</span>
                </Button>
            ))}
        </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full">
        <header className="flex items-center justify-between p-4 border-b shrink-0 gap-4">
            <div className="flex items-center gap-3">
                <AlertTriangle className="size-8 text-primary" />
                <div>
                        <h1 className="text-xl font-bold">Report an Incident</h1>
                        <p className="text-xs text-muted-foreground">Your anonymous report helps keep the community safe.</p>
                </div>
            </div>
            <Alert variant="destructive" className="bg-destructive/10 w-fit">
                <AlertTriangle className="size-4" />
                <AlertDescription className="text-sm">
                    If this is an emergency, please call 911 immediately. Voz is not a replacement for emergency services.
                </AlertDescription>
            </Alert>
        </header>

        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
                <Card className="max-w-4xl mx-auto">
                     <CardHeader>
                        <CardTitle>AI-Assisted Reporting</CardTitle>
                        <CardDescription>
                            {incidentType ? `You are reporting: ${incidentType}` : "Select an incident type below to begin."}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col h-[60vh]">
                            <ScrollArea className="flex-1" ref={scrollAreaRef}>
                                <div className="p-4 space-y-6">
                                    {messages.length === 0 && !isLoading && renderWelcomeMessage()}

                                    {messages.map((message, index) => (
                                        <div key={index} className={cn(
                                            "flex items-start gap-3",
                                            message.role === "user" ? "justify-end" : "justify-start"
                                        )}>
                                            {message.role === 'model' && (
                                                <Avatar className="h-8 w-8">
                                                    <AvatarImage asChild src="/logo.svg">
                                                        <Logo />
                                                    </AvatarImage>
                                                    <AvatarFallback>VB</AvatarFallback>
                                                </Avatar>
                                            )}
                                            <div className={cn(
                                                "p-3 rounded-lg max-w-xs md:max-w-md",
                                                message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                                            )}>
                                                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                            </div>
                                        </div>
                                    ))}
                                    {isLoading && (
                                        <div className="flex items-start gap-3 justify-start">
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage asChild src="/logo.svg">
                                                    <Logo />
                                                </AvatarImage>
                                                <AvatarFallback>VB</AvatarFallback>
                                            </Avatar>
                                            <div className="p-3 rounded-lg bg-muted space-y-2">
                                                <Skeleton className="h-3 w-24" />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </ScrollArea>
                            {incidentType && (
                                <div className="p-4 border-t bg-background flex-col space-y-2">
                                    <form onSubmit={(e) => {e.preventDefault(); sendMessage(input);}} className="flex w-full items-center gap-2">
                                        <Input
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder="Describe the incident..."
                                        autoComplete="off"
                                        disabled={isLoading || !user}
                                        />
                                        <Button type="submit" size="icon" disabled={isLoading || !input.trim() || !user}>
                                            <Send className="h-4 w-4" />
                                            <span className="sr-only">Send</span>
                                        </Button>
                                    </form>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    </div>
  );
}
