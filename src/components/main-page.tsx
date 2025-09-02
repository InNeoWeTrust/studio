
"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
import { Settings, Newspaper, Video, Users, CloudSun, GraduationCap, Shield, Megaphone, MapPin, X, AlertTriangle, HeartHandshake, BookOpen, Home, Wrench, Globe, Cpu } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarSeparator,
  SidebarTrigger,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { AppHeader } from "@/components/app-header";
import MapView from "@/components/map-view";
import { MOCK_ALERTS } from "@/lib/data";
import type { Alert } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Button } from "./ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Logo } from "@/components/icons";
import { AlertCard } from "./alert-card";
import { WeatherDisplay } from "./weather-display";
import Link from 'next/link';
import { DailyChallengeCard } from "./daily-challenge-card";

export default function MainPage() {
  const { toast } = useToast();
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const { user, loading } = useAuth();
  const [isClient, setIsClient] = useState(false)
 
  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient) return;

    const hasShownWelcome = sessionStorage.getItem('voz-welcome-shown');
    if (user && !loading && !hasShownWelcome) {
      const displayName = user.isAnonymous ? "there" : user.displayName || user.email?.split('@')[0] || "there";
      toast({
        title: `Hi ${displayName} 👋`,
        description: "Here’s today’s update.",
      });
      sessionStorage.setItem('voz-welcome-shown', 'true');
    }
  }, [user, loading, toast, isClient]);


  const handleAlertSelect = useCallback((alert: Alert) => {
    setSelectedAlert((prev) => (prev?.id === alert.id ? null : alert));
  }, []);
  
  const handleCloseCard = () => {
    setSelectedAlert(null);
  }

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Logo className="size-24 animate-pulse" />
      </div>
    );
  }

  return (
    <SidebarProvider>
    <div className="flex h-screen bg-background">
      <Sidebar variant="floating" collapsible="icon">
        <div className="flex items-center justify-between p-2">
          <div className="group-data-[collapsible=icon]:hidden">
            <Link href="/" className="w-full">
                <AppHeader />
            </Link>
          </div>
           <div className="hidden group-data-[collapsible=icon]:block">
             <SidebarTrigger />
           </div>
        </div>
        <SidebarSeparator />
        <SidebarContent className="p-2 overflow-auto">
            <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/detainee-finder" tooltip="Detainee Finder" className="text-sidebar-accent-foreground">
                      <Shield />
                      <span>Detainee Finder</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton href="/education" tooltip="Education Hub" className="text-sidebar-accent-foreground">
                      <GraduationCap />
                      <span>Education Hub</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton href="/groups" tooltip="Community Groups" className="text-sidebar-accent-foreground">
                      <Users />
                      <span>Community Groups</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/learn" tooltip="Learn A.I." className="text-sidebar-accent-foreground">
                      <Cpu />
                      <span>Learn A.I.</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton href="/videos" tooltip="Live Videos" className="text-sidebar-accent-foreground">
                      <Video />
                      <span>Live Videos</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton href="/news" tooltip="News" className="text-sidebar-accent-foreground">
                        <Newspaper />
                        <span>News</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <div className="flex items-center justify-between w-full">
                        <SidebarMenuButton href="/our-earth" tooltip="Our Earth" className="flex-grow text-sidebar-accent-foreground">
                            <Globe />
                            <span>Our Earth</span>
                        </SidebarMenuButton>
                        <WeatherDisplay />
                    </div>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/ur-village" tooltip="UR Village" className="text-sidebar-accent-foreground">
                      <HeartHandshake />
                      <span>UR Village</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>

              <>
                <SidebarSeparator className="my-4" />
                <SidebarGroup>
                    <div className="px-2 pb-2">
                      <DailyChallengeCard />
                    </div>
                    <SidebarGroupLabel>Community Alerts</SidebarGroupLabel>
                    <div className="flex flex-col gap-2">
                        {MOCK_ALERTS.map((alert) => (
                           <AlertCard 
                             key={alert.id}
                             alert={alert} 
                             onSelect={handleAlertSelect} 
                             isSelected={selectedAlert?.id === alert.id} 
                           />
                        ))}
                    </div>
                </SidebarGroup>
              </>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter className="p-2 flex flex-col gap-2">
           <div className="flex items-center justify-between group-data-[collapsible=icon]:justify-center">
                 <Button asChild className="group-data-[collapsible=icon]:size-8">
                    <Link href="/live" className="flex items-center justify-start gap-2">
                        <Video className="size-5" />
                        <span className="group-data-[collapsible=icon]:hidden">Go Live</span>
                    </Link>
                </Button>
                 <Button variant="ghost" asChild className="group-data-[collapsible=icon]:size-8">
                    <Link href="/settings" className="flex items-center justify-start gap-2">
                        <Settings className="size-5" />
                        <span className="group-data-[collapsible=icon]:hidden">Settings</span>
                    </Link>
                </Button>
            </div>
             <div className="flex items-center justify-center p-2 group-data-[collapsible=icon]:hidden">
                <SidebarTrigger />
            </div>
        </SidebarFooter>
      </Sidebar>
      <main className="flex-1 relative overflow-hidden">
        <MapView alerts={MOCK_ALERTS} selectedAlert={selectedAlert} onMarkerClick={handleAlertSelect} />
        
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
      </main>
    </div>
    </SidebarProvider>
  );
}
