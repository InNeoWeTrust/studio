
"use client";

import { useState, useRef, useEffect, type FormEvent, useCallback } from "react";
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
import { MessageCircle, Send, Map, Video, Newspaper, Shield, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { chat } from "@/ai/flows/support-chat-flow";
import { type ChatInput } from "@/ai/flows/support-chat";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "./icons";
import { Skeleton } from "./ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { addMessageToConversation, getOrCreateConversation, type Message } from "@/lib/chat-service";

const QUICK_REPLIES = [
    { text: "Learn how to use the map", icon: <Map className="size-4 mr-2" /> },
    { text: "Start or join a live stream", icon: <Video className="size-4 mr-2" /> },
    { text: "Share or read community news", icon: <Newspaper className="size-4 mr-2" /> },
    { text: "Report an incident (protest, ICE raid, crime)", icon: <Shield className="size-4 mr-2" /> },
    { text: "Talk to a human support", icon: <User className="size-4 mr-2" /> },
];


export function SupportChatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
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
    if (isOpen && user) {
        loadConversation();
    }
  }, [isOpen, user, loadConversation]);


  const sendMessage = useCallback(async (messageText: string) => {
    if (!messageText.trim() || isLoading || !user || !conversationId) return;

    const userMessage: Message = { role: "user", content: messageText };
    setMessages((prev) => [...prev, userMessage]);
    await addMessageToConversation(conversationId, userMessage);

    setInput("");
    setIsLoading(true);

    try {
        const chatInput: ChatInput = {
            message: messageText,
            history: messages,
        }
        const result = await chat(chatInput);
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
      // In a real app, you might want to handle this more gracefully,
      // e.g., by adding an error message to the chat history in Firestore.
       setMessages(prev => prev.slice(0, -1));
    } finally {
        setIsLoading(false);
    }
  }, [isLoading, user, conversationId, messages, toast]);


  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };
  
  const handleQuickReply = (text: string) => {
    sendMessage(text);
  }

  const renderWelcomeMessage = () => (
    <div className="flex flex-col items-center text-center p-4">
         <Avatar className="h-12 w-12 mb-4">
            <AvatarImage asChild src="/logo.svg">
                <Logo />
            </AvatarImage>
            <AvatarFallback>VB</AvatarFallback>
        </Avatar>
        <p className="font-semibold text-foreground">
             👋 Hi, I’m VozBot!
        </p>
        <p className="text-muted-foreground text-sm mt-1">
             I’m here to help you explore, stay safe, and connect with your community. What would you like to do today?
        </p>
        <div className="grid grid-cols-1 gap-2 mt-6 w-full">
            {QUICK_REPLIES.map((reply, index) => (
                <Button key={index} variant="outline" className="justify-start h-auto py-2" onClick={() => handleQuickReply(reply.text)}>
                    {reply.icon}
                    <span>{reply.text}</span>
                </Button>
            ))}
        </div>
    </div>
  );

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          className="fixed bottom-4 right-4 h-16 w-16 rounded-full shadow-lg z-50"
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
                {messages.length > 0 && messages.map((message, index) => (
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
                 {messages.length === 0 && !isLoading && renderWelcomeMessage()}
            </div>
        </ScrollArea>
        <SheetFooter className="p-4 border-t bg-background">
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
