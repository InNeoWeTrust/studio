
"use client";

import { useState } from "react";
import { AppHeader } from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NewsCard } from "@/components/news-card";
import { MOCK_NEWS_ARTICLES, NEWS_CATEGORIES, type NewsCategory } from "@/lib/news-data";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";

export default function NewsPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredArticles = (category: NewsCategory) => {
        return MOCK_NEWS_ARTICLES.filter(
            (article) =>
                article.category === category &&
                article.headline.toLowerCase().includes(searchQuery.toLowerCase())
        );
    };

    return (
        <div className="flex flex-col h-screen bg-background">
            <header className="flex items-center justify-between p-4 border-b shrink-0">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/">
                            <ArrowLeft />
                        </Link>
                    </Button>
                    <AppHeader />
                </div>
                 <div className="w-full max-w-sm">
                    <Input 
                        placeholder="Search news..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </header>
            <main className="flex-1 overflow-y-auto">
                 <Tabs defaultValue={NEWS_CATEGORIES[0]} className="h-full flex flex-col">
                    <div className="p-4 border-b">
                        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
                            {NEWS_CATEGORIES.map((category) => (
                                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                            ))}
                        </TabsList>
                    </div>
                    {NEWS_CATEGORIES.map((category) => (
                         <TabsContent key={category} value={category} className="flex-1 overflow-y-auto">
                            <ScrollArea className="h-full">
                                <div className="p-4 md:p-8 grid gap-6">
                                    {filteredArticles(category).length > 0 ? (
                                        filteredArticles(category).map((article) => (
                                            <NewsCard key={article.id} article={article} />
                                        ))
                                    ) : (
                                        <div className="text-center text-muted-foreground py-16">
                                            <p>No articles found in this category.</p>
                                        </div>
                                    )}
                                </div>
                            </ScrollArea>
                        </TabsContent>
                    ))}
                </Tabs>
            </main>
        </div>
    );
}
