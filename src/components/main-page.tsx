
"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import Link from 'next/link';
import { Settings, Radio, Newspaper, Video, Users } from 'lucide-react';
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
} from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AppHeader } from "@/components/app-header";
import MapView from "@/components/map-view";
import { AlertCard } from "@/components/alert-card";
import { MOCK_ALERTS } from "@/lib/data";
import type { Alert } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { type AlertCategory } from "@/lib/data";

const LOCAL_STORAGE_KEY = "voz-alerts-categories";


export default function MainPage() {
  const { toast } = useToast();
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<Set<AlertCategory>>(
    new Set()
  );
  
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSelectedCategories(new Set(parsed));
        }
      } catch (error) {
        console.error("Failed to parse categories from local storage", error);
        // If parsing fails, maybe default to all categories
        setSelectedCategories(new Set());
      }
    } else {
        // If nothing is in local storage, default to all categories selected
        setSelectedCategories(new Set());
    }
  }, []);


  const filteredAlerts = useMemo(() => {
     if (selectedCategories.size === 0) {
      return MOCK_ALERTS;
    }
    return MOCK_ALERTS.filter(alert => selectedCategories.has(alert.category));
  }, [selectedCategories]);

  const handleAlertSelect = useCallback((alert: Alert) => {
    setSelectedAlert(alert);
    toast({
      title: `Navigating to: ${alert.title}`,
      description: "The map has been centered on the selected alert.",
    });
  }, [toast]);
  
  const clearSelectedAlert = () => setSelectedAlert(null);

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <div className="flex items-center justify-between p-2">
          <AppHeader />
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
            </SidebarMenu>
          <ScrollArea className="h-full">
            <div className="p-4 space-y-3">
              {filteredAlerts.map((alert) => (
                <AlertCard key={alert.id} alert={alert} onSelect={handleAlertSelect} />
              ))}
            </div>
          </ScrollArea>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter className="p-2">
            <Button variant="ghost" asChild>
                <Link href="/settings" className="flex items-center gap-2">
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
        <div className="relative h-full w-full">
          <MapView alerts={filteredAlerts} selectedAlert={selectedAlert} onMarkerClick={handleAlertSelect} />

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
            <Button asChild size="lg">
                <Link href="/live" className="flex items-center gap-2 shadow-2xl">
                    <Radio className="size-5" />
                    <span>Go Live</span>
                </Link>
            </Button>
          </div>

          {selectedAlert && (
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-full max-w-sm">
                 <Card className="bg-background/90 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="text-lg">{selectedAlert.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">{selectedAlert.description}</p>
                        <Button variant="ghost" size="sm" className="mt-4 w-full" onClick={clearSelectedAlert}>
                            Close
                        </Button>
                    </CardContent>
                </Card>
            </div>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
