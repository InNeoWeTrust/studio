
"use client";

import { useState, useMemo, useEffect } from "react";
import Link from 'next/link';
import { useRouter } from "next/navigation";
import { ArrowLeft, Map, List, SlidersHorizontal, Eye, AlertTriangle } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MapView from "@/components/map-view";
import { MOCK_ALERTS } from "@/lib/data"; // Using alerts as stand-in for video locations
import { MOCK_VIDEOS } from "@/lib/videos-data";
import type { LiveVideo } from "@/lib/videos-data";
import { LiveVideoCard } from "@/components/live-video-card";
import { 
    DropdownMenu, 
    DropdownMenuContent, 
    DropdownMenuItem, 
    DropdownMenuLabel, 
    DropdownMenuSeparator, 
    DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ALERT_CATEGORIES, type AlertCategory } from "@/lib/data";
import type { Alert as AlertType } from "@/lib/types";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


export default function VideosPage() {
    const [selectedVideo, setSelectedVideo] = useState<LiveVideo | null>(null);
    const [selectedCategories, setSelectedCategories] = useState<Set<AlertCategory>>(new Set());
    const [sortBy, setSortBy] = useState("recent");
    const [isAgeVerified, setIsAgeVerified] = useState(false);
    const router = useRouter();

    useEffect(() => {
        // Check session storage to see if the user has already verified their age
        const ageVerified = sessionStorage.getItem('voz-age-verified');
        if (ageVerified === 'true') {
            setIsAgeVerified(true);
        }
    }, []);

    const handleAgeVerification = () => {
        sessionStorage.setItem('voz-age-verified', 'true');
        setIsAgeVerified(true);
    };

    const handleExit = () => {
        router.push('/');
    };

    const handleCategoryChange = (category: AlertCategory) => {
        setSelectedCategories(prev => {
          const newSet = new Set(prev);
          if (newSet.has(category)) {
            newSet.delete(category);
          } else {
            newSet.add(category);
          }
          return newSet;
        });
      };
    
    const filteredVideos = useMemo(() => {
        let videos = [...MOCK_VIDEOS];

        if (selectedCategories.size > 0) {
            videos = videos.filter(video => selectedCategories.has(video.category));
        }

        if (sortBy === "trusted") {
            videos.sort((a, b) => (b.streamer.trustScore || 0) - (a.streamer.trustScore || 0));
        } else { // 'recent'
            videos.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        }

        return videos;
    }, [selectedCategories, sortBy]);

    const videoAlerts: AlertType[] = useMemo(() => {
        return filteredVideos.map(video => ({
            id: video.id,
            type: video.streamer.trustScore && video.streamer.trustScore > 80 ? 'official' : 'community',
            category: video.category,
            title: video.title,
            description: `Live stream by ${video.streamer.name}`,
            location: video.location,
            timestamp: video.timestamp,
            source: video.streamer.name
        }));
    }, [filteredVideos]);


     if (!isAgeVerified) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-sidebar p-4">
                <Card className="max-w-md w-full text-center">
                    <CardHeader>
                        <div className="flex justify-center mb-4">
                            <AlertTriangle className="size-12 text-destructive" />
                        </div>
                        <CardTitle className="text-2xl font-bold">Viewer Discretion Advised</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-muted-foreground">
                            This page contains live video streams. Some footage may include sensitive content intended only for mature audiences (18+). Viewer discretion is strongly advised before proceeding.
                        </p>
                        <p className="font-bold">Are you 18 years of age or older?</p>
                        <div className="flex justify-center gap-4 pt-4">
                            <Button size="lg" onClick={handleAgeVerification}>Yes, I am 18+</Button>
                            <Button size="lg" variant="outline" onClick={handleExit}>No, Go Back</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }


    return (
        <div className="flex flex-col h-screen bg-sidebar">
             <header className="flex items-center justify-between p-4 border-b shrink-0 gap-4 bg-background">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/">
                            <ArrowLeft />
                        </Link>
                    </Button>
                    <AppHeader />
                </div>
                 <div className="flex items-center gap-2">
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                           <Button variant="outline">
                                <SlidersHorizontal className="mr-2"/>
                                Filter
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {ALERT_CATEGORIES.map(cat => (
                                <DropdownMenuItem key={cat} onSelect={(e) => { e.preventDefault(); handleCategoryChange(cat); }}>
                                    <span className={`mr-2 h-2 w-2 rounded-full ${selectedCategories.has(cat) ? 'bg-primary' : 'bg-muted'}`} />
                                    {cat}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                     </DropdownMenu>
                    <Select onValueChange={setSortBy} defaultValue="recent">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Sort by..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="recent">Most Recent</SelectItem>
                            <SelectItem value="trusted">Most Trusted</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
            </header>

            <main className="flex-1 overflow-y-auto bg-background">
                 <Tabs defaultValue="feed" className="h-full flex flex-col">
                    <div className="p-4 border-b">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="feed"><List className="mr-2"/>Feed View</TabsTrigger>
                            <TabsTrigger value="map"><Map className="mr-2"/>Map View</TabsTrigger>
                        </TabsList>
                    </div>
                     <TabsContent value="feed" className="flex-1 overflow-y-auto">
                        <ScrollArea className="h-full">
                            <Alert variant="destructive" className="m-4">
                                <AlertTriangle className="h-4 w-4" />
                                <AlertTitle>Viewer Discretion Advised</AlertTitle>
                                <AlertDescription>
                                    This page contains live video streams. Some footage may include sensitive content intended only for mature audiences (18+). Viewer discretion is strongly advised before proceeding.
                                </AlertDescription>
                            </Alert>
                            <div className="p-4 md:p-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {filteredVideos.map(video => (
                                    <LiveVideoCard key={video.id} video={video} />
                                ))}
                                {filteredVideos.length === 0 && (
                                     <div className="text-center text-muted-foreground py-16 col-span-full">
                                        <p>No live videos match your filters.</p>
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                    </TabsContent>
                     <TabsContent value="map" className="flex-1 bg-muted">
                        <MapView 
                            alerts={videoAlerts}
                            selectedAlert={null}
                            onMarkerClick={() => {}}
                         />
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    );
}
