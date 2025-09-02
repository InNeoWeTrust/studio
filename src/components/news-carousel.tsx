
"use client";

import { useMemo } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { MOCK_NEWS_ARTICLES } from '@/lib/news-data';
import { NewsCard } from '@/components/news-card';
import { SidebarGroupLabel } from './ui/sidebar';
import Autoplay from "embla-carousel-autoplay";

export function NewsCarousel() {
    const environmentalNews = useMemo(() => {
        return MOCK_NEWS_ARTICLES.filter(article => article.category === 'Environment' || article.category === 'World');
    }, []);

    return (
        <div className="group-data-[collapsible=icon]:hidden">
            <SidebarGroupLabel>News Highlights</SidebarGroupLabel>
            <Carousel 
                className="w-full"
                plugins={[
                    Autoplay({
                      delay: 5000,
                      stopOnInteraction: true,
                    }),
                ]}
                opts={{
                    align: "start",
                    loop: true,
                }}
             >
                <CarouselContent className="-ml-1">
                    {environmentalNews.map((article, index) => (
                        <CarouselItem key={index} className="pl-1 basis-11/12">
                             <div className="p-1 h-full">
                                <NewsCard article={article} />
                             </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </div>
    )
}
