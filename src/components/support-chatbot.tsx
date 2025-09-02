
"use client";

import { useState, useRef, useEffect, type FormEvent, useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetTrigger,
} from "@/components/ui/sheet";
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


const QUICK_REPLIES = [
    { id: "map", text: "Use the Map", icon: <Map className="size-4 mr-2" /> },
    { id: "stream", text: "Live Streams", icon: <Video className="size-4 mr-2" /> },
    { id: "news", text: "Community News", icon: <Newspaper className="size-4 mr-2" /> },
    { id: "report", text: "Report an Incident", icon: <Shield className="size-4 mr-2" /> },
    { id: "human", text: "Talk to Support", icon: <User className="size-4 mr-2" /> },
];

const REPORT_QUICK_REPLIES = [
    { id: "protest", text: "Protest", icon: <Users className="size-4 mr-2" /> },
    { id: "ice", text: "ICE raid", icon: <Shield className="size-4 mr-2" /> },
    { id: "crime", text: "Crime", icon: <AlertTriangle className="size-4 mr-2" /> },
    { id: "other", text: "Other", icon: <MessageCircle className="size-4 mr-2" /> },
];


export function SupportChatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [activeQuickReplies, setActiveQuickReplies] = useState(QUICK_REPLIES);
  const [currentFlow, setCurrentFlow] = useState<'chat' | 'report'>('chat');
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
            // If there's history, don't show initial quick replies
            if (conversation.messages.length > 0) {
                setActiveQuickReplies([]);
            }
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
    if (isOpen && user) {
        loadConversation();
    } else if (!isOpen) {
        // Reset to initial state when closing
        setMessages([]);
        setActiveQuickReplies(QUICK_REPLIES);
        setCurrentFlow('chat');
        setIncidentType(null);
    }
  }, [isOpen, user, loadConversation]);


  const sendMessage = useCallback(async (messageText: string) => {
    if (!messageText.trim() || isLoading || !user || !conversationId) return;

    setActiveQuickReplies([]);
    const userMessage: Message = { role: "user", content: messageText };
    setMessages((prev) => [...prev, userMessage]);
    await addMessageToConversation(conversationId, userMessage);

    setInput("");
    setIsLoading(true);

    try {
        const currentHistory = [...messages, userMessage];
        let result: { response: string };

        if (currentFlow === 'report' && incidentType) {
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
  }, [isLoading, user, conversationId, messages, toast, currentFlow, incidentType]);


  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };
  
  const handleQuickReply = async (id: string, text: string) => {
    if (id === 'report') {
        setActiveQuickReplies([]);
        const userMessage: Message = { role: "user", content: text };
        const botResponse1: Message = { role: "model", content: "Thanks for keeping the community safe. What type of report do you want to file?" };
        const botResponse2: Message = { role: "model", content: "⚠️ If this is an emergency, please call 911 immediately. Voz cannot replace emergency services." };
        
        setMessages(prev => [...prev, userMessage, botResponse1, botResponse2]);
        if(conversationId) {
            await addMessageToConversation(conversationId, userMessage);
            await addMessageToConversation(conversationId, botResponse1);
            await addMessageToConversation(conversationId, botResponse2);
        }
        setActiveQuickReplies(REPORT_QUICK_REPLIES);
        return;
    }

    if (['protest', 'ice', 'crime', 'other'].includes(id)) {
        const selectedType = text as 'Protest' | 'ICE raid' | 'Crime' | 'Other';
        setCurrentFlow('report');
        setIncidentType(selectedType);

        const userMessage: Message = { role: "user", content: text };
        const botResponse: Message = { role: "model", content: `Understood. I'm ready to take your report about the ${text}. Please describe what is happening in as much detail as you can.` };
        
        setMessages(prev => [...prev, userMessage, botResponse]);
        if (conversationId) {
            await addMessageToConversation(conversationId, userMessage);
            await addMessageToConversation(conversationId, botResponse);
        }
        setActiveQuickReplies([]);
        return;
    }

    sendMessage(text);
  }

  const renderWelcomeMessage = () => (
     <div className="relative flex flex-col items-center justify-end text-center p-4 h-64 rounded-lg overflow-hidden">
        <Image
            src="https://picsum.photos/seed/fashion-headshot/400/600"
            alt="Fashion headshot"
            fill
            className="object-cover"
            data-ai-hint="fashion headshot"
        />
         <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
         <div className="relative z-10 text-white">
            <Avatar className="h-12 w-12 mb-2 border-2 border-white/50 mx-auto">
                <AvatarImage asChild src="/logo.svg">
                    <Logo />
                </AvatarImage>
                <AvatarFallback>VB</AvatarFallback>
            </Avatar>
            <p className="font-semibold text-white">
                👋 Hi, I’m VozBot!
            </p>
            <p className="text-white/80 text-sm mt-1">
                How can I help you today?
            </p>
        </div>
    </div>
  );

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          className="fixed bottom-4 right-4 h-16 w-16 rounded-full shadow-lg z-50 bg-sidebar text-sidebar-foreground hover:bg-sidebar/90"
          size="icon"
        >
          <MessageCircle className="h-8 w-8" />
          <span className="sr-only">Open Chat</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col p-0" side="right">
        <SheetHeader className="p-4 border-b">
          <SheetTitle className="flex items-center gap-2">
            <Logo className="size-8" />
            Voz Support
          </SheetTitle>
        </SheetHeader>
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
            <div className="p-4 space-y-6">
                {messages.length === 0 && !isLoading && renderWelcomeMessage()}

                {messages.map((message, index) => (
                    message.content.startsWith('⚠️') ? (
                         <Alert key={index} variant="destructive" className="bg-destructive/10">
                            <AlertTriangle className="size-4" />
                            <AlertDescription>
                               {message.content.substring(2)}
                            </AlertDescription>
                        </Alert>
                    ) : (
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
                    )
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
        <SheetFooter className="p-4 border-t bg-background flex-col space-y-2">
            {activeQuickReplies.length > 0 && (
                <div className="flex flex-wrap gap-2 justify-center">
                    {activeQuickReplies.map((reply) => (
                        <Button key={reply.id} variant="outline" size="sm" className="h-auto py-1.5" onClick={() => handleQuickReply(reply.id, reply.text)}>
                            {reply.icon}
                            <span>{reply.text}</span>
                        </Button>
                    ))}
                </div>
            )}
            <form onSubmit={handleSubmit} className="flex w-full items-center gap-2">
                <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                autoComplete="off"
                disabled={isLoading || !user}
                />
                <Button type="submit" size="icon" disabled={isLoading || !input.trim() || !user}>
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
                </Button>
            </form>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
