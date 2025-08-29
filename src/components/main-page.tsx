
"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import Link from 'next/link';
import { useRouter } from "next/navigation";
import { Settings, Radio, Newspaper, Video, Users, CloudSun, GraduationCap, Megaphone, MapPin, Shield } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarContent,
  SidebarSeparator,
  SidebarTrigger,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
} from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AppHeader } from "@/components/app-header";
import MapView from "@/components/map-view";
import { MOCK_ALERTS } from "@/lib/data";
import type { Alert } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Logo } from "@/components/icons";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCard } from "@/components/alert-card";


export default function MainPage() {
  const { toast } = useToast();
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const { user, loading } = useAuth();
  const router = useRouter();

  const handleAlertSelect = useCallback((alert: Alert) => {
    setSelectedAlert(alert);
  }, []);
  
  const clearSelectedAlert = () => setSelectedAlert(null);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Logo className="size-24 animate-pulse" />
      </div>
    );
  }

  return (
    <SidebarProvider>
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
        <SidebarContent>
            <SidebarMenu>
                 <SidebarMenuItem>
                    <SidebarMenuButton href="/" isActive={true} tooltip="Alerts Feed">
                        <Newspaper />
                        <span>Alerts Feed</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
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
                        <CloudSun />
                        <span>Weather</span>
                        <SidebarMenuBadge>72°</SidebarMenuBadge>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter className="p-2 space-y-1">
             <Button variant="default" className="w-full justify-start text-base py-6" asChild>
                <Link href="/live">
                    <Megaphone className="mr-4"/>
                    Create Alert
                </Link>
            </Button>
            <Button variant="ghost" asChild>
                <Link href="/settings" className="flex items-center justify-start gap-2">
                    <Settings className="size-5" />
                    <span>Settings</span>
                </Link>
            </Button>
        </SidebarFooter>
         <div className="flex items-center justify-center p-2 group-data-[collapsible=icon]:hidden">
            <SidebarTrigger />
        </div>
      </Sidebar>
      <SidebarInset>
        <Tabs defaultValue="incidents" className="h-full w-full">
            <div className="relative h-full w-full">
                <MapView alerts={MOCK_ALERTS} selectedAlert={selectedAlert} onMarkerClick={handleAlertSelect} />

                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 w-full max-w-sm px-4">
                     <TabsList className="grid w-full grid-cols-2 shrink-0 h-12 shadow-lg">
                        <TabsTrigger value="incidents" className="text-sm">
                            <Shield className="mr-1.5" />
                            Incidents ({MOCK_ALERTS.length})
                        </TabsTrigger>
                        <TabsTrigger value="users" className="text-sm">
                            <Users className="mr-1.5" />
                            Users (0)
                        </TabsTrigger>
                    </TabsList>
                </div>


                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
                    <Button asChild size="lg" variant="destructive">
                        <Link href="/live" className="flex items-center gap-2 shadow-2xl">
                            <Radio className="size-5" />
                            <span>Go Live</span>
                        </Link>
                    </Button>
                </div>

                {selectedAlert && (
                    <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-full max-w-sm z-10">
                        <Card className="bg-background/90 backdrop-blur-sm">
                            <CardHeader className="p-4">
                                <CardTitle className="text-lg">{selectedAlert.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 pt-0">
                                <p className="text-sm text-muted-foreground">{selectedAlert.description}</p>
                                <Button variant="outline" size="sm" className="mt-4 w-full" onClick={clearSelectedAlert}>
                                    Close
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>

            {/* These contents now live in a hidden container, controlled by the TabsList on the map */}
             <div className="hidden">
                <TabsContent value="incidents">
                    <ScrollArea className="h-full">
                        <div className="space-y-1 p-2">
                        {MOCK_ALERTS.map((alert) => (
                            <AlertCard key={alert.id} alert={alert} onSelect={handleAlertSelect} />
                        ))}
                        </div>
                    </ScrollArea>
                </TabsContent>
                <TabsContent value="users">
                    <div className="p-4 text-center text-sm text-muted-foreground">
                        <p>Nearby user functionality is coming soon.</p>
                    </div>
                </TabsContent>
             </div>
        </Tabs>
      </SidebarInset>
    </SidebarProvider>
  );
}
