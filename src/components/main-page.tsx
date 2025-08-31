
"use client";

import { useState, useCallback, useMemo } from "react";
import { Settings, Newspaper, Video, Users, CloudSun, GraduationCap, Shield, Megaphone, MapPin, X, AlertTriangle } from 'lucide-react';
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
import { AlertCard } from "@/components/alert-card";
import { WeatherDisplay } from "./weather-display";
import Link from 'next/link';
import NewsPage from "@/app/news/page";
import EducationPage from "@/app/education/page";
import ReportIncidentView from "./report-incident-view";

type DashboardView = "map" | "news" | "education" | "reports";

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
      case "news":
        return <NewsPage />;
      case "education":
        return <EducationPage />;
      case "reports":
        return <ReportIncidentView />;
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
            <AppHeader />
          </div>
           <div className="hidden group-data-[collapsible=icon]:block">
             <SidebarTrigger />
          </div>
        </div>
        <SidebarSeparator />
        <SidebarContent className="p-0">
          <ScrollArea className="h-full p-2">
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => setActiveView("map")} isActive={activeView === "map"} tooltip="Map View">
                        <MapPin />
                        <span>Map View</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => setActiveView("news")} isActive={activeView === "news"} tooltip="News">
                        <Newspaper />
                        <span>News</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => setActiveView("education")} isActive={activeView === "education"} tooltip="Education Hub">
                      <GraduationCap />
                      <span>Education</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => setActiveView("reports")} isActive={activeView === "reports"} tooltip="Report Incident">
                      <AlertTriangle />
                      <span>Report Incident</span>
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
          </ScrollArea>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter className="p-2 flex flex-col gap-2">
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
                <SidebarMenuButton href="/detainee-finder" tooltip="Detainee Finder">
                    <Shield />
                    <span>Detainee Finder</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
           </SidebarMenu>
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
