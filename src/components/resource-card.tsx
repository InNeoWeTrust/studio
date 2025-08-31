
"use client";

import type { FC } from "react";
import type { Resource } from "@/lib/resources-data";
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
import { Bookmark, ExternalLink, Globe, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

interface ResourceCardProps {
  resource: Resource;
  icon: React.ReactNode;
  onSelect: () => void;
  isSelected?: boolean;
}

export const ResourceCard: FC<ResourceCardProps> = ({ resource, icon, onSelect, isSelected }) => {

  return (
     <Card 
        className={cn(
            "cursor-pointer transition-all hover:shadow-md",
            isSelected ? "bg-muted ring-2 ring-primary border-primary" : "bg-card hover:bg-muted/50"
        )}
        onClick={onSelect}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
                <div className="flex-shrink-0 text-primary">
                    {icon}
                </div>
                <CardTitle className="text-base font-bold leading-tight">
                    {resource.name}
                </CardTitle>
            </div>
            <Badge variant="secondary" className="shrink-0">{resource.category}</Badge>
        </div>
      </CardHeader>
      <CardContent className="py-0">
        <p className="text-sm text-muted-foreground line-clamp-3">{resource.description}</p>
      </CardContent>
      <CardFooter className="mt-4 flex justify-between items-center bg-muted/50 py-2 px-4">
            <div className="flex flex-wrap gap-1">
                {resource.eligibility.slice(0, 2).map(tag => (
                    <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                ))}
            </div>
             <Button variant="default" size="sm" asChild onClick={(e) => e.stopPropagation()}>
                <a href={resource.contact.website} target="_blank" rel="noopener noreferrer">
                    View <ExternalLink className="ml-2 size-3"/>
                </a>
            </Button>
      </CardFooter>
    </Card>
  );
};
