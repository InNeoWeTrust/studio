
"use client";

import type { FC } from "react";
import React, { useState, useEffect } from "react";
import type { Scholarship } from "@/lib/education-data";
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
import { Bookmark, ExternalLink, Calendar, Target, DollarSign, MapPin } from "lucide-react";
import { ShareButton } from "./share-button";
import { addMonths, format } from "date-fns";

interface ScholarshipCardProps {
  item: Scholarship;
}

export const ScholarshipCard: FC<ScholarshipCardProps> = ({ item }) => {

  const [deadline, setDeadline] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Calculate the date on the client-side to avoid hydration mismatch
    const deadlineDate = addMonths(new Date(), item.deadlineMonths);
    setDeadline(format(deadlineDate, 'PPP'));
  }, [item.deadlineMonths]);


  const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}/education?id=${item.id}` : '';
  const shareText = `Check out this opportunity: ${item.title} from ${item.organization}. #VozEducation`;

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader>
        <Badge variant="secondary" className="mb-2 w-fit">{item.organization}</Badge>
        <CardTitle className="text-lg font-bold leading-tight">
           <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
            {item.title}
          </a>
        </CardTitle>
        <CardDescription className="text-sm line-clamp-3 pt-1">{item.description}</CardDescription>
      </CardHeader>
      <CardContent className="py-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
             <div className="flex items-center gap-1.5 text-primary">
                <DollarSign className="size-4"/>
                <span>{item.amount > 0 ? item.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) : 'Varies'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
                <Calendar className="size-4"/>
                <span>{isClient ? deadline : "..."}</span>
            </div>
             <div className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="size-4"/>
                <span>{item.location}</span>
            </div>
        </div>
        <div className="mt-4">
             <h4 className="text-xs font-semibold text-muted-foreground mb-2">Eligibility Tags</h4>
            <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                ))}
            </div>
        </div>
      </CardContent>
      <CardFooter className="mt-auto flex justify-end items-center bg-muted/50 py-3 px-4 gap-1">
        <ShareButton
            title={item.title}
            text={shareText}
            url={shareUrl}
            variant="ghost"
            size="icon"
            className="h-8 w-8"
        />
        <Button variant="ghost" size="icon" className="h-8 w-8">
            <Bookmark className="size-4" />
        </Button>
        <Button variant="outline" size="sm" asChild>
             <a href={item.url} target="_blank" rel="noopener noreferrer">
                Apply Now
            </a>
        </Button>
      </CardFooter>
    </Card>
  );
};
