
"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Newspaper, Search, ChevronDown, MapPin, List, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { NewsCard } from "@/components/news-card";
import { MOCK_NEWS_ARTICLES, NEWS_CATEGORIES, type NewsCategory } from "@/lib/news-data";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MapView from "@/components/map-view";
import type { Alert as AlertType } from "@/lib/types";

export default function NewsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<NewsCategory>(NEWS_CATEGORIES[0]);
    const [selectedAlert, setSelectedAlert] = useState<AlertType | null>(null);

    const filteredArticles = useMemo(() => {
        return MOCK_NEWS_ARTICLES.filter(
            (article) =>
                article.category === selectedCategory &&
                (article.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                 article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                 article.content.toLowerCase().includes(searchQuery.toLowerCase()))
        );
    }, [selectedCategory, searchQuery]);

    const newsAlerts: AlertType[] = useMemo(() => {
        return filteredArticles().map(article => ({
            id: article.id,
            type: article.type,
            category: article.category,
            title: article.headline,
            description: article.description,
            location: { lat: 34.0522, lng: -118.2437 }, // Placeholder coordinates
            timestamp: article.timestamp,
            source: article.source,
        }));
    }, [filteredArticles]);

    return (
        <div className="flex flex-col h-full bg-background">
             <header className="flex items-center justify-between p-4 border-b shrink-0 gap-4">
                <div className="flex items-center gap-4">
                     <div className="flex items-center gap-3">
                        <Newspaper className="size-8 text-primary" />
                        <div>
                             <h1 className="text-xl font-bold">News Hub</h1>
                             <p className="text-xs text-muted-foreground">Stay updated with the latest news tailored for you.</p>
                        </div>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                     <Button variant="outline" asChild>
                        <Link href="/">
                            <MapPin className="mr-2"/>
                            Map
                        </Link>
                    </Button>
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                        <Input 
                            placeholder="Search by keyword, topic, or source..."
                            className="pl-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline">
                          {selectedCategory}
                          <ChevronDown className="ml-2 size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuRadioGroup value={selectedCategory} onValueChange={(value) => setSelectedCategory(value as NewsCategory)}>
                          {NEWS_CATEGORIES.map((category) => (
                            <DropdownMenuRadioItem key={category} value={category}>{category}</DropdownMenuRadioItem>
                          ))}
                        </DropdownMenuRadioGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                 </div>
            </header>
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
                            <div className="p-4 md:p-8">
                                <h2 className="text-2xl font-bold mb-6">{selectedCategory} News</h2>
                                <div className="grid gap-6 md:grid-cols-2">
                                    {filteredArticles().length > 0 ? (
                                        filteredArticles().map((article) => (
                                            <NewsCard key={article.id} article={article} />
                                        ))
                                    ) : (
                                        <div className="text-center text-muted-foreground py-16 col-span-full">
                                            <p>No articles found for this category or search term.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </ScrollArea>
                    </TabsContent>
                    <TabsContent value="map" className="flex-1 bg-muted">
                        <MapView 
                            alerts={newsAlerts}
                            selectedAlert={selectedAlert}
                            onMarkerClick={setSelectedAlert}
                         />
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    );
}
