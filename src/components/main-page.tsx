
"use client";

import { useState, useCallback } from "react";
import Link from 'next/link';
import { useRouter } from "next/navigation";
import { Settings, Newspaper, Video, Users, CloudSun, GraduationCap, Shield, Megaphone, MapPin, X } from 'lucide-react';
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
} from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AppHeader } from "@/components/app-header";
import MapView from "@/components/map-view";
import { MOCK_ALERTS } from "@/lib/data";
import type { Alert } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Button } from "./ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Logo } from "@/components/icons";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCard } from "@/components/alert-card";
import { WeatherDisplay } from "./weather-display";


export default function MainPage() {
  const { toast } = useToast();
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const { user, loading } = useAuth();
  const router = useRouter();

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
    <div className="flex h-screen">
      <Sidebar collapsible="icon">
        <div className="flex items-center justify-between p-2">
          <div className="group-data-[collapsible=icon]:hidden">
            <AppHeader />
          </div>
           <div className="hidden group-data-[collapsible=icon]:block">
             <SidebarTrigger />
          </div>
        </div>
        <SidebarSeparator />
        <SidebarContent className="p-2 flex flex-col gap-2">
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton href="/videos" tooltip="Live Videos">
                        <Video />
                        <span>Live Videos</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton href="/groups" tooltip="Community Groups">
                        <Users />
                        <span>Groups</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton href="/news" tooltip="News">
                        <Newspaper />
                        <span>News</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton href="/education" tooltip="Education Hub">
                        <GraduationCap />
                        <span>Education</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                     <SidebarMenuButton href="/weather" tooltip="Weather Alerts">
                        <div className="flex justify-between w-full items-center">
                            <div className="flex items-center gap-2">
                                <CloudSun />
                                <span>Weather</span>
                            </div>
                            <WeatherDisplay />
                        </div>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
             <Tabs defaultValue="incidents" className="h-full w-full flex flex-col">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="incidents">
                        <Shield className="mr-1.5" />
                        Incidents
                    </TabsTrigger>
                    <TabsTrigger value="users">
                        <Users className="mr-1.5" />
                        Users
                    </TabsTrigger>
                </TabsList>

                <div className="relative h-64 w-full my-2 rounded-md overflow-hidden border">
                    <MapView alerts={MOCK_ALERTS} selectedAlert={selectedAlert} onMarkerClick={handleAlertSelect} />
                    {selectedAlert && (
                        <Card className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 w-[95%] shadow-2xl">
                            <CardHeader className="p-2">
                                <CardTitle className="flex items-start justify-between text-xs">
                                <span>{selectedAlert.title}</span>
                                <Button variant="ghost" size="icon" className="h-5 w-5" onClick={handleCloseCard}>
                                    <X className="h-3 w-3" />
                                </Button>
                                </CardTitle>
                            </CardHeader>
                        </Card>
                    )}
                </div>

                 <TabsContent value="incidents" className="m-0 flex-1">
                    <ScrollArea className="h-full">
                        <div className="space-y-1 py-2">
                        {MOCK_ALERTS.map((alert) => (
                            <AlertCard key={alert.id} alert={alert} onSelect={handleAlertSelect} isSelected={selectedAlert?.id === alert.id} />
                        ))}
                        </div>
                    </ScrollArea>
                </TabsContent>
                <TabsContent value="users" className="m-0 flex-1">
                    <div className="p-4 text-center text-sm text-muted-foreground h-full flex items-center justify-center">
                        <p>Nearby user functionality is coming soon.</p>
                    </div>
                </TabsContent>
            </Tabs>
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
      <main className="flex-1 relative hidden md:block">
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
