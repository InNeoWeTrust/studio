
"use client";

import { useState, useCallback, useEffect } from "react";
import Link from 'next/link';
import { Settings, Newspaper, Video, Users, Shield, MapPin, X, HeartHandshake, Globe, Cpu, Menu, GraduationCap, CpuIcon, LifeBuoy, BookOpen } from 'lucide-react';
import { AppHeader } from "@/components/app-header";
import MapView from "@/components/map-view";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Logo } from "@/components/icons";
import { AlertCard } from "@/components/alert-card";
import { WeatherDisplay } from "@/components/weather-display";
import { NewsCarousel } from "@/components/news-carousel";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { getFirestore, collection, onSnapshot, query, orderBy, limit } from "firebase/firestore";
import type { Alert } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";


const NAV_LINKS = [
    { href: "/learn", icon: <CpuIcon />, text: "A.I. & Coding" },
    { href: "/groups", icon: <Users />, text: "Community Groups" },
    { href: "/detainee-finder", icon: <Shield />, text: "Detainee Finder" },
    { href: "/education", icon: <GraduationCap />, text: "Education Hub" },
    { href: "/videos", icon: <Video />, text: "Live Videos" },
    { href: "/news", icon: <Newspaper />, text: "News Hub" },
    { href: "/our-earth", icon: <Globe />, text: "Our Earth" },
    { href: "/ur-village", icon: <HeartHandshake />, text: "UR Village" },
    { href: "/learn/rights", icon: <BookOpen />, text: "Know Your Rights"},
    { href: "/support", icon: <LifeBuoy />, text: "Support"},
];


export default function HomePage() {
  const { toast } = useToast();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loadingAlerts, setLoadingAlerts] = useState(true);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const { user, loading: userLoading } = useAuth();
  const [isClient, setIsClient] = useState(false)
 
  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient) return;

    const hasShownWelcome = sessionStorage.getItem('voz-welcome-shown');
    if (user && !userLoading && !hasShownWelcome) {
      const displayName = user.isAnonymous ? "there" : user.displayName || user.email?.split('@')[0] || "there";
      toast({
        title: `Hi ${displayName} 👋`,
        description: "Here’s today’s update.",
      });
      sessionStorage.setItem('voz-welcome-shown', 'true');
    }
  }, [user, userLoading, toast, isClient]);

  useEffect(() => {
    const db = getFirestore();
    const alertsCollection = collection(db, "alerts");
    const q = query(alertsCollection, orderBy("timestamp", "desc"), limit(50));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const fetchedAlerts: Alert[] = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            // Convert Firestore Timestamp to ISO string
            const alert: Alert = {
                id: doc.id,
                ...data,
                timestamp: data.timestamp.toDate().toISOString(),
            } as Alert;
            fetchedAlerts.push(alert);
        });
        setAlerts(fetchedAlerts);
        setLoadingAlerts(false);
    }, (error) => {
        console.error("Error fetching real-time alerts:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not fetch real-time alerts.",
        });
        setLoadingAlerts(false);
    });

    return () => unsubscribe();
  }, [toast]);


  const handleAlertSelect = useCallback((alert: Alert) => {
    setSelectedAlert((prev) => (prev?.id === alert.id ? null : alert));
  }, []);
  
  const handleCloseCard = () => {
    setSelectedAlert(null);
  }

  if (userLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Logo className="size-24 animate-pulse" />
      </div>
    );
  }

  const MainNav = () => (
     <nav className="flex flex-col gap-1 p-2">
        {NAV_LINKS.map(link => (
            <Button key={link.href} variant="ghost" size="sm" className="justify-start gap-2" asChild>
                <Link href={link.href}>
                    {link.icon}
                    {link.text}
                </Link>
            </Button>
        ))}
    </nav>
  );

  return (
    <div className="flex h-screen flex-col bg-background">
        <header className="flex h-16 items-center justify-between border-b px-4 shrink-0">
            <div className="flex items-center gap-4">
                 <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon" className="md:hidden">
                            <Menu />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="p-4 sm:max-w-xs">
                        <Link href="/" className="mb-4 flex">
                            <AppHeader />
                        </Link>
                        <MainNav />
                    </SheetContent>
                </Sheet>
                <div className="hidden md:block">
                     <Link href="/">
                        <AppHeader />
                    </Link>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <WeatherDisplay />
                <Button asChild>
                    <Link href="/live">
                        <Video />
                        Go Live
                    </Link>
                </Button>
                <Button variant="ghost" asChild size="icon">
                    <Link href="/settings">
                        <Settings />
                    </Link>
                </Button>
            </div>
        </header>

        <main className="flex-1 grid md:grid-cols-[350px_1fr] overflow-hidden">
            {/* Left Panel */}
            <div className="hidden md:flex md:flex-col border-r sidebar">
                <div className="flex-1 flex flex-col">
                    <MainNav />
                     <ScrollArea className="flex-1 p-4 border-t">
                        <h2 className="text-lg font-bold mb-4">Community Alerts</h2>
                        {loadingAlerts ? (
                             <div className="flex flex-col gap-2">
                                <Skeleton className="h-20 w-full" />
                                <Skeleton className="h-20 w-full" />
                                <Skeleton className="h-20 w-full" />
                             </div>
                        ) : (
                            <div className="flex flex-col gap-2">
                                {alerts.map((alert) => (
                                <AlertCard 
                                    key={alert.id}
                                    alert={alert} 
                                    onSelect={handleAlertSelect} 
                                    isSelected={selectedAlert?.id === alert.id} 
                                />
                                ))}
                            </div>
                        )}
                    </ScrollArea>
                </div>
                <div className="p-4 border-t">
                    <NewsCarousel />
                </div>
            </div>
            {/* Right Panel (Map) */}
            <div className="relative h-full">
                <MapView alerts={alerts} selectedAlert={selectedAlert} onMarkerClick={handleAlertSelect} />
                
                {selectedAlert && (
                    <Card className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-full max-w-md shadow-2xl">
                        <CardHeader>
                            <CardTitle className="flex items-start justify-between">
                               <span>{selectedAlert.title}</span>
                               <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleCloseCard}>
                                   <X className="h-4 w-4" />
                               </Button>
                            </CardTitle>
                            <CardDescription>{selectedAlert.category} - {selectedAlert.source}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p>{selectedAlert.description}</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </main>
    </div>
  );
}
