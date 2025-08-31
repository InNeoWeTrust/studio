
"use client";

import { FC, useState, useEffect } from "react";
import Link from 'next/link';
import type { NewsArticle } from "@/lib/news-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bookmark, ExternalLink } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { OfficialIcon, CommunityIcon, Sparkles } from "./icons";
import { ShareButton } from "./share-button";
import { summarizeNews } from "@/ai/flows/summarize-news-flow";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "./ui/skeleton";

interface NewsCardProps {
  article: NewsArticle;
}

export const NewsCard: FC<NewsCardProps> = ({ article }) => {
  const isOfficial = article.type === "official";
  const [timeAgo, setTimeAgo] = useState("");
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setTimeAgo(
        formatDistanceToNow(new Date(article.timestamp), {
            addSuffix: true,
        })
    );
  }, [article.timestamp]);

  const handleSummarize = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (summary) {
        setSummary(null); // Allow re-summarizing or hiding
        return;
    }

    setIsLoadingSummary(true);
    try {
        const result = await summarizeNews({ content: article.content });
        setSummary(result.summary);
    } catch (error) {
        console.error("Error summarizing article:", error);
        toast({
            variant: "destructive",
            title: "Summarization Failed",
            description: "Could not generate a summary for this article.",
        });
    } finally {
        setIsLoadingSummary(false);
    }
  };

  const handleExternalLink = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(article.url, '_blank', 'noopener,noreferrer');
  }

  const SourceIcon = isOfficial ? OfficialIcon : CommunityIcon;

  return (
    <Link href={`/news/${article.id}`} className="flex flex-col h-full">
        <Card className="flex flex-col flex-1 transition-all hover:shadow-lg h-full">
        <CardHeader>
            <div className="flex items-start justify-between gap-4">
            <div className="flex-grow">
                <CardDescription className="flex items-center gap-2 text-xs mb-2">
                    <SourceIcon className="size-4 text-muted-foreground" />
                    <span>{article.source}</span>
                    <span className="text-muted-foreground/50">|</span>
                    <span>{timeAgo}</span>
                </CardDescription>
                <CardTitle className="text-lg font-bold leading-tight hover:underline">
                    {article.headline}
                </CardTitle>
            </div>
            <Badge variant={isOfficial ? "default" : "secondary"} className="shrink-0 rounded-md">
                    {article.category}
                </Badge>
            </div>
        </CardHeader>
        <CardContent className="py-0 flex-1">
            <p className="text-sm text-muted-foreground line-clamp-3">{article.description}</p>
            {isLoadingSummary && (
                <div className="mt-4 space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-4/6" />
                </div>
            )}
            {summary && (
                <div className="mt-4 p-3 rounded-md bg-muted/50 border border-border/50">
                    <h4 className="flex items-center text-sm font-semibold mb-2 text-primary">
                        <Sparkles className="size-4 mr-2" />
                        AI Summary
                    </h4>
                    <p className="text-sm font-medium text-foreground">{summary}</p>
                </div>
            )}
        </CardContent>
        <CardFooter className="mt-auto flex justify-between items-center bg-muted/50 py-2 px-4">
            <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{article.location}</p>
            <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleSummarize} disabled={isLoadingSummary} aria-label="Summarize Article">
                    <Sparkles className={`size-4 transition-colors ${summary ? 'text-primary' : ''}`} />
                </Button>
                <ShareButton
                    title={article.headline}
                    text={`Voz Alert: ${article.headline}`}
                    url={article.url}
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                />
                <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Bookmark Article" onClick={(e) => { e.preventDefault(); e.stopPropagation(); /* TODO: Implement bookmark */ }}>
                    <Bookmark className="size-4" />
                </Button>
                <Button variant="ghost" size="icon" asChild className="h-8 w-8" aria-label="Read More" onClick={handleExternalLink}>
                    <a href={article.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="size-4" />
                    </a>
                </Button>
            </div>
        </CardFooter>
        </Card>
    </Link>
  );
};
