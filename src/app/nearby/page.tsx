
"use client";

import { useState } from "react";
import Link from 'next/link';
import { ArrowLeft, MapPin, List, SlidersHorizontal, Eye, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MapView from "@/components/map-view";
import { MOCK_ALERTS } from "@/lib/data";
import { MOCK_VIDEOS } from "@/lib/videos-data";
import type { LiveVideo } from "@/lib/videos-data";
import { LiveVideoCard } from "@/components/live-video-card";
import { MOCK_USERS } from "@/lib/users-data";
import { NearbyUserCard } from "@/components/nearby-user-card";
import { NearbyIncidentCard } from "@/components/nearby-incident-card";
import { Alert } from "@/lib/types";


export default function NearbyPage() {
    const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

    const handleAlertSelect = (alert: Alert) => {
        setSelectedAlert(alert);
    };

    return (
        <div className="flex flex-col h-screen bg-background">
             <header className="flex items-center justify-between p-4 border-b shrink-0 gap-4">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/">
                            <ArrowLeft />
                        </Link>
                    </Button>
                    <div className="flex items-center gap-3">
                        <MapPin className="size-8 text-primary" />
                        <div>
                             <h1 className="text-xl font-bold">Nearby Activity</h1>
                             <p className="text-xs text-muted-foreground">Live incidents and users in your area.</p>
                        </div>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                     <Button variant="outline">
                        <SlidersHorizontal className="mr-2"/>
                        Filters
                    </Button>
                 </div>
            </header>

            <main className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 overflow-hidden">
                {/* Map View */}
                <div className="md:col-span-2 lg:col-span-3 h-full bg-muted">
                     <MapView 
                        alerts={MOCK_ALERTS}
                        selectedAlert={selectedAlert}
                        onMarkerClick={handleAlertSelect}
                     />
                </div>

                {/* Sidebar */}
                <div className="flex flex-col h-full border-l">
                    <Tabs defaultValue="incidents" className="flex-1 flex flex-col">
                        <TabsList className="grid w-full grid-cols-2 shrink-0 rounded-none border-b">
                            <TabsTrigger value="incidents">
                                <Shield className="mr-2"/>
                                Incidents ({MOCK_ALERTS.length})
                            </TabsTrigger>
                            <TabsTrigger value="users">
                                <Users className="mr-2"/>
                                Users ({MOCK_USERS.length})
                            </TabsTrigger>
                        </TabsList>
                        <TabsContent value="incidents" className="flex-1 overflow-y-auto">
                            <ScrollArea className="h-full">
                                <div className="p-2 space-y-2">
                                   {MOCK_ALERTS.map(alert => (
                                        <NearbyIncidentCard key={alert.id} alert={alert} onSelect={handleAlertSelect} isSelected={selectedAlert?.id === alert.id} />
                                   ))}
                                </div>
                            </ScrollArea>
                        </TabsContent>
                        <TabsContent value="users" className="flex-1 overflow-y-auto">
                             <ScrollArea className="h-full">
                                <div className="p-2 space-y-2">
                                     {MOCK_USERS.map(user => (
                                         <NearbyUserCard key={user.id} user={user} />
                                     ))}
                                </div>
                            </ScrollArea>
                        </TabsContent>
                    </Tabs>
                </div>
            </main>
        </div>
    );
}
