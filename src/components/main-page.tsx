"use client";

import { useState, useMemo, useCallback } from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarContent,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AppHeader } from "@/components/app-header";
import MapView from "@/components/map-view";
import { AlertCard } from "@/components/alert-card";
import { AlertFilters } from "@/components/alert-filters";
import { MOCK_ALERTS, ALERT_CATEGORIES, type AlertCategory } from "@/lib/data";
import type { Alert } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

export default function MainPage() {
  const { toast } = useToast();
  const [selectedCategories, setSelectedCategories] = useState<Set<AlertCategory>>(
    new Set(ALERT_CATEGORIES)
  );
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

  const handleCategoryChange = useCallback((category: AlertCategory, isSelected: boolean) => {
    setSelectedCategories((prev) => {
      const newSet = new Set(prev);
      if (isSelected) {
        newSet.add(category);
      } else {
        newSet.delete(category);
      }
      return newSet;
    });
  }, []);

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
        <AppHeader />
        <SidebarSeparator />
        <AlertFilters
          selectedCategories={selectedCategories}
          onCategoryChange={handleCategoryChange}
        />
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
        <div className="flex items-center justify-center p-2">
            <SidebarTrigger />
        </div>
      </Sidebar>
      <SidebarInset>
        <div className="relative h-full w-full">
          <MapView alerts={filteredAlerts} selectedAlert={selectedAlert} onMarkerClick={handleAlertSelect} />
          {selectedAlert && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-full max-w-sm">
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
