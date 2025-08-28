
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

interface AlertCardProps {
  alert: Alert;
  onSelect: (alert: Alert) => void;
}

export const AlertCard: FC<AlertCardProps> = ({ alert, onSelect }) => {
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

  return (
    <Card
      className="cursor-pointer transition-all hover:shadow-md hover:bg-muted/50"
      onClick={() => onSelect(alert)}
    >
      <CardHeader className="p-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-grow">
            <CardTitle className="text-sm font-bold flex items-center gap-2 leading-snug">
              {isOfficial ? (
                <OfficialIcon className="size-4 text-primary" />
              ) : (
                <CommunityIcon className="size-4 text-accent-foreground" />
              )}
              {alert.title}
            </CardTitle>
            <CardDescription className="mt-1 text-xs">{timeAgo}</CardDescription>
          </div>
          <Badge variant={isOfficial ? "default" : "secondary"} className="text-xs shrink-0 rounded-md">
            {alert.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="px-3 pb-3">
        <p className="text-xs text-muted-foreground line-clamp-2">{alert.description}</p>
      </CardContent>
    </Card>
  );
};
