
"use client";

import { useState, useEffect } from "react";
import Link from 'next/link';
import Image from 'next/image';
import { MOCK_NEWS_ARTICLES, type NewsArticle } from "@/lib/news-data";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Bookmark, ExternalLink, Share2, Sparkles, Calendar, User } from 'lucide-react';
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { NewsCard } from "@/components/news-card";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from 'date-fns';
import { ShareButton } from "@/components/share-button";
import { useToast } from "@/hooks/use-toast";
import { summarizeNews } from "@/ai/flows/summarize-news-flow";

export default function ArticleDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate fetching article data
    const foundArticle = MOCK_NEWS_ARTICLES.find(a => a.id === id) || null;
    setArticle(foundArticle);
    
    if (foundArticle) {
      // Simulate fetching related articles
      const related = MOCK_NEWS_ARTICLES.filter(
        a => a.id !== id && a.category === foundArticle.category
      ).slice(0, 3);
      setRelatedArticles(related);
    }
    
    setLoading(false);
  }, [id]);

  const handleSummarize = async () => {
    if (!article) return;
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

  if (loading) {
    return <ArticleSkeleton />;
  }

  if (!article) {
    return (
      <div className="flex flex-col h-screen bg-background">
        <header className="flex items-center p-4 border-b shrink-0">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/news">
                    <ArrowLeft />
                </Link>
            </Button>
        </header>
        <main className="flex-1 flex items-center justify-center text-center">
            <div>
                <h1 className="text-2xl font-bold">Article not found</h1>
                <p className="text-muted-foreground">The news article you are looking for does not exist.</p>
                <Button asChild className="mt-4">
                    <Link href="/news">Return to News Hub</Link>
                </Button>
            </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
        <header className="flex items-center justify-between p-4 border-b shrink-0 sticky top-0 bg-background/95 backdrop-blur z-10">
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/news">
                        <ArrowLeft />
                    </Link>
                </Button>
                <div className="text-sm font-medium text-muted-foreground">
                    <Link href="/news" className="hover:underline">News Hub</Link>
                    <span className="mx-2">/</span>
                    <Link href={`/news?category=${article.category}`} className="hover:underline">{article.category}</Link>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                    <Bookmark className="mr-2" />
                    Bookmark
                </Button>
                <ShareButton 
                    title={article.headline}
                    text={`Voz Alert: ${article.headline}`}
                    url={article.url}
                    size="sm"
                    variant="outline"
                >
                    <Share2 className="mr-2"/>
                    Share
                </ShareButton>
            </div>
        </header>
        <main className="flex-1">
            <div className="max-w-4xl mx-auto p-4 md:p-8">
                <article>
                    <header className="space-y-4 mb-8">
                        <Badge variant="secondary" className="w-fit">{article.category}</Badge>
                        <h1 className="text-3xl md:text-5xl font-bold leading-tight">{article.headline}</h1>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <User className="size-4" />
                                <span>{article.source}</span>
                            </div>
                             <div className="flex items-center gap-2">
                                <Calendar className="size-4" />
                                <span>{format(new Date(article.timestamp), 'PPP')}</span>
                            </div>
                        </div>
                    </header>
                    
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-8">
                        <Image src={`https://picsum.photos/seed/${article.id}/1200/675`} alt={article.headline} fill className="object-cover" data-ai-hint="news article"/>
                    </div>
                    
                    <div className="prose prose-lg max-w-none text-foreground dark:prose-invert prose-p:text-foreground/80 prose-a:text-primary">
                        <p className="lead text-xl font-medium">{article.description}</p>
                        <Separator className="my-8" />

                        <div className="space-y-2 mb-8">
                            <Button onClick={handleSummarize} disabled={isLoadingSummary} variant="outline">
                                <Sparkles className="mr-2"/>
                                {isLoadingSummary ? 'Generating...' : (summary ? 'Hide Summary' : 'Generate AI Summary')}
                            </Button>
                            {isLoadingSummary && (
                                <div className="mt-4 space-y-2">
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-5/6" />
                                </div>
                            )}
                            {summary && (
                                <div className="mt-4 p-4 rounded-md bg-muted/50 border">
                                    <p className="text-base font-medium">{summary}</p>
                                </div>
                            )}
                        </div>

                        {/* Full content with line breaks */}
                        {article.content.split('\n').map((paragraph, index) => (
                           <p key={index}>{paragraph}</p>
                        ))}

                         <div className="mt-8 not-prose">
                            <Button asChild>
                                <a href={article.url} target="_blank" rel="noopener noreferrer">
                                    Read Original Source
                                    <ExternalLink className="ml-2"/>
                                </a>
                            </Button>
                        </div>
                    </div>
                </article>

                <Separator className="my-12" />

                <section>
                    <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {relatedArticles.map(related => (
                            <NewsCard key={related.id} article={related} />
                        ))}
                    </div>
                </section>
            </div>
        </main>
    </div>
  );
}


const ArticleSkeleton = () => (
    <div className="flex flex-col min-h-screen bg-background">
        <header className="flex items-center justify-between p-4 border-b shrink-0">
            <Skeleton className="h-10 w-48" />
            <div className="flex gap-2">
                <Skeleton className="h-9 w-24" />
                <Skeleton className="h-9 w-24" />
            </div>
        </header>
        <main className="flex-1">
            <div className="max-w-4xl mx-auto p-4 md:p-8">
                <div className="space-y-4 mb-8">
                    <Skeleton className="h-6 w-24" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-10 w-3/4" />
                    <div className="flex gap-6">
                        <Skeleton className="h-5 w-32" />
                        <Skeleton className="h-5 w-32" />
                    </div>
                </div>
                <Skeleton className="w-full aspect-video rounded-lg mb-8" />
                 <div className="space-y-4">
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-5/6" />
                    <Skeleton className="h-6 w-full" />
                 </div>

                 <Separator className="my-12" />

                 <div>
                    <Skeleton className="h-8 w-48 mb-6" />
                     <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <div className="space-y-2">
                            <Skeleton className="h-40 w-full" />
                            <Skeleton className="h-5 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                        </div>
                        <div className="space-y-2">
                            <Skeleton className="h-40 w-full" />
                            <Skeleton className="h-5 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                        </div>
                         <div className="space-y-2">
                            <Skeleton className="h-40 w-full" />
                            <Skeleton className="h-5 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                        </div>
                    </div>
                 </div>
            </div>
        </main>
    </div>
);

