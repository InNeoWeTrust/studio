
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Newspaper, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NewsCard } from "@/components/news-card";
import { MOCK_NEWS_ARTICLES, NEWS_CATEGORIES, type NewsCategory } from "@/lib/news-data";

export default function NewsPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredArticles = (category: NewsCategory) => {
        return MOCK_NEWS_ARTICLES.filter(
            (article) =>
                article.category === category &&
                (article.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                 article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                 article.content.toLowerCase().includes(searchQuery.toLowerCase()))
        );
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
                        <Newspaper className="size-8 text-primary" />
                        <div>
                             <h1 className="text-xl font-bold">News Hub</h1>
                             <p className="text-xs text-muted-foreground">Stay updated with the latest news tailored for you.</p>
                        </div>
                    </div>
                </div>
                 <div className="relative w-full max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                    <Input 
                        placeholder="Search by keyword, topic, or source..."
                        className="pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </header>
            <main className="flex-1 overflow-y-auto">
                 <Tabs defaultValue={NEWS_CATEGORIES[0]} className="h-full flex flex-col">
                    <div className="p-4 border-b">
                        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-8">
                            {NEWS_CATEGORIES.map((category) => (
                                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                            ))}
                        </TabsList>
                    </div>
                    {NEWS_CATEGORIES.map((category) => (
                         <TabsContent key={category} value={category} className="flex-1 overflow-y-auto">
                            <ScrollArea className="h-full">
                                <div className="p-4 md:p-8 grid gap-6 md:grid-cols-2">
                                    {filteredArticles(category).length > 0 ? (
                                        filteredArticles(category).map((article) => (
                                            <NewsCard key={article.id} article={article} />
                                        ))
                                    ) : (
                                        <div className="text-center text-muted-foreground py-16 col-span-full">
                                            <p>No articles found for this category or search term.</p>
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
