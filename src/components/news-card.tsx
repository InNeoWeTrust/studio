
"use client";

import { FC, useState, useEffect } from "react";
import type { NewsArticle } from "@/lib/news-data";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bookmark, ExternalLink } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { OfficialIcon, CommunityIcon, Share2 } from "./icons";
import { ShareButton } from "./share-button";

interface NewsCardProps {
  article: NewsArticle;
}

export const NewsCard: FC<NewsCardProps> = ({ article }) => {
  const isOfficial = article.type === "official";
  const [timeAgo, setTimeAgo] = useState("");

  useEffect(() => {
    setTimeAgo(
        formatDistanceToNow(new Date(article.timestamp), {
            addSuffix: true,
        })
    );
  }, [article.timestamp]);

  const SourceIcon = isOfficial ? OfficialIcon : CommunityIcon;

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-grow">
            <CardDescription className="flex items-center gap-2 text-xs mb-2">
                <SourceIcon className="size-4 text-muted-foreground" />
                <span>{article.source}</span>
                <span className="text-muted-foreground/50">|</span>
                <span>{timeAgo}</span>
            </CardDescription>
            <CardTitle className="text-lg font-bold leading-tight">
              <a href={article.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {article.headline}
              </a>
            </CardTitle>
          </div>
           <Badge variant={isOfficial ? "default" : "secondary"} className="shrink-0 rounded-md">
                {article.category}
            </Badge>
        </div>
      </CardHeader>
      <CardFooter className="mt-auto flex justify-between items-center bg-muted/50 py-3 px-6">
        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{article.location}</p>
        <div className="flex items-center gap-1">
            <ShareButton
                title={article.headline}
                text={`Voz Alert: ${article.headline}`}
                url={article.url}
                variant="ghost"
                size="icon"
                className="h-8 w-8"
            />
            <Button variant="ghost" size="icon" className="h-8 w-8">
                <Bookmark className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                 <a href={article.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="size-4" />
                </a>
            </Button>
        </div>
      </CardFooter>
    </Card>
  );
};
