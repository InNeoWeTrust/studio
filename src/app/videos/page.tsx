
"use client";

import { useState, useMemo } from "react";
import Link from 'next/link';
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


export default function VideosPage() {
    const [selectedVideo, setSelectedVideo] = useState<LiveVideo | null>(null);
    const [selectedCategories, setSelectedCategories] = useState<Set<AlertCategory>>(new Set());
    const [sortBy, setSortBy] = useState("recent");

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


    return (
        <div className="flex flex-col h-screen bg-background">
             <header className="flex items-center justify-between p-4 border-b shrink-0 gap-4">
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

            <div className="p-4 border-b border-destructive/50">
                 <Alert variant="destructive" className="bg-destructive/10">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle className="font-bold">Viewer Discretion Advised</AlertTitle>
                    <AlertDescription>
                        This page contains live video streams. Some footage may include sensitive content intended only for mature audiences (18+). Viewer discretion is strongly advised before proceeding.
                    </AlertDescription>
                </Alert>
            </div>

            <main className="flex-1 overflow-y-auto">
                 <Tabs defaultValue="feed" className="h-full flex flex-col">
                    <div className="p-4 border-b">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="feed"><List className="mr-2"/>Feed View</TabsTrigger>
                            <TabsTrigger value="map"><Map className="mr-2"/>Map View</TabsTrigger>
                        </TabsList>
                    </div>
                     <TabsContent value="feed" className="flex-1 overflow-y-auto">
                        <ScrollArea className="h-full">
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
