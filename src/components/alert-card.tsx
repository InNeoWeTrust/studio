
"use client";

import { FC, useState, useEffect } from "react";
import type { Alert } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CommunityIcon, OfficialIcon } from "@/components/icons";
import { formatDistanceToNow } from "date-fns";
import { ShareButton } from "./share-button";
import { cn } from "@/lib/utils";

interface AlertCardProps {
  alert: Alert;
  onSelect: (alert: Alert) => void;
  isSelected?: boolean;
}

export const AlertCard: FC<AlertCardProps> = ({ alert, onSelect, isSelected }) => {
  const isOfficial = alert.type === "official";
  const [timeAgo, setTimeAgo] = useState("");

  useEffect(() => {
    // This check is important to prevent hydration errors in Next.js
    if (typeof window !== "undefined") {
        setTimeAgo(
            formatDistanceToNow(new Date(alert.timestamp), {
                addSuffix: true,
            })
        );
    }
  }, [alert.timestamp]);

  const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}?alert=${alert.id}` : '';


  return (
    <Card
      className={cn(
        "cursor-pointer transition-all hover:shadow-md border",
        isSelected ? "bg-muted ring-2 ring-primary border-primary" : "bg-card hover:bg-muted/50"
        )}
      onClick={() => onSelect(alert)}
    >
      <CardHeader className="p-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-grow overflow-hidden">
            <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-bold flex items-center gap-1.5 leading-snug truncate">
                {isOfficial ? (
                    <OfficialIcon className="size-4 text-primary shrink-0" />
                ) : (
                    <CommunityIcon className="size-4 text-accent-foreground shrink-0" />
                )}
                <span className="truncate">{alert.title}</span>
                </CardTitle>
                <div onClick={(e) => e.stopPropagation()}>
                    <ShareButton 
                        title={alert.title}
                        text={alert.description}
                        url={shareUrl}
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6"
                    />
                </div>
            </div>
            <CardDescription className="mt-0.5 text-[10px]">{timeAgo}</CardDescription>
          </div>
          <Badge variant={isOfficial ? "default" : "secondary"} className="text-[10px] shrink-0 rounded-md whitespace-nowrap">
            {alert.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="px-2 pb-2">
        <p className="text-[11px] text-muted-foreground line-clamp-2">{alert.description}</p>
      </CardContent>
    </Card>
  );
};
