
"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import Link from 'next/link';
import { Settings, Radio } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarContent,
  SidebarSeparator,
  SidebarTrigger,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AppHeader } from "@/components/app-header";
import MapView from "@/components/map-view";
import { AlertCard } from "@/components/alert-card";
import { MOCK_ALERTS, ALERT_CATEGORIES, type AlertCategory } from "@/lib/data";
import type { Alert } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { AlertFilters } from "./alert-filters";

const LOCAL_STORAGE_KEY = "voz-alerts-categories";

export default function MainPage() {
  const { toast } = useToast();
  const [selectedCategories, setSelectedCategories] = useState<Set<AlertCategory>>(
    new Set(ALERT_CATEGORIES)
  );
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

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
      }
    }
  }, []);
  
  useEffect(() => {
    const categoriesToStore = JSON.stringify(Array.from(selectedCategories));
    localStorage.setItem(LOCAL_STORAGE_KEY, categoriesToStore);
  }, [selectedCategories]);


  const handleAlertSelect = useCallback((alert: Alert) => {
    setSelectedAlert(alert);
    toast({
      title: `Navigating to: ${alert.title}`,
      description: "The map has been centered on the selected alert.",
    });
  }, [toast]);
  
  const clearSelectedAlert = () => setSelectedAlert(null);

  const filteredAlerts = useMemo(() => {
    return MOCK_ALERTS.filter((alert) => selectedCategories.has(alert.category));
  }, [selectedCategories]);

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <div className="flex items-center justify-between p-2">
          <AppHeader />
        </div>
        <SidebarSeparator />
        <SidebarContent>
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
        <div className="flex items-center justify-center p-2">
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
