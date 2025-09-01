
"use client";

import { useState, useCallback, useMemo } from "react";
import { Settings, Newspaper, Video, Users, CloudSun, GraduationCap, Shield, Megaphone, MapPin, X, AlertTriangle, HeartHandshake, BookOpen, Home, Wrench } from 'lucide-react';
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

type DashboardView = "map";

export default function MainPage() {
  const { toast } = useToast();
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [activeView, setActiveView] = useState<DashboardView>("map");
  const { user, loading } = useAuth();

  const handleAlertSelect = useCallback((alert: Alert) => {
    setSelectedAlert((prev) => (prev?.id === alert.id ? null : alert));
  }, []);
  
  const handleCloseCard = () => {
    setSelectedAlert(null);
  }

  const renderActiveView = () => {
    switch (activeView) {
      case "map":
        return <MapView alerts={MOCK_ALERTS} selectedAlert={selectedAlert} onMarkerClick={handleAlertSelect} />;
      default:
        return <MapView alerts={MOCK_ALERTS} selectedAlert={selectedAlert} onMarkerClick={handleAlertSelect} />;
    }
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
      <Sidebar>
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
                  <SidebarMenuButton href="/home" tooltip="Home">
                      <Home />
                      <span>Home</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton href="/detainee-finder" tooltip="Detainee Finder">
                      <Shield />
                      <span>Detainee Finder</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton href="/education" tooltip="Education Hub">
                      <GraduationCap />
                      <span>Education Hub</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/groups" tooltip="Community Groups">
                      <Users />
                      <span>Community Groups</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/learn" tooltip="Learn A.I.">
                      <BookOpen />
                      <span>Learn A.I.</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton href="/videos" tooltip="Live Videos">
                      <Video />
                      <span>Live Videos</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton href="/news" tooltip="News">
                        <Newspaper />
                        <span>News</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <div className="flex items-center justify-between w-full">
                        <SidebarMenuButton href="/our-earth" tooltip="Our Earth" className="flex-grow">
                            <CloudSun />
                            <span>Our Earth</span>
                        </SidebarMenuButton>
                        <WeatherDisplay />
                    </div>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton href="/tools" tooltip="Tools">
                      <Wrench />
                      <span>Tools</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/ur-village" tooltip="UR Village">
                      <HeartHandshake />
                      <span>UR Village</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>

            {activeView === 'map' && (
              <>
                <SidebarSeparator className="my-4" />
                <SidebarGroup>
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
            )}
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
        {renderActiveView()}
        
        {selectedAlert && activeView === 'map' && (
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
