
"use client";

import { FC, useState, useEffect } from "react";
import type { Alert } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { CommunityIcon, OfficialIcon } from "@/components/icons";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

interface NearbyIncidentCardProps {
  alert: Alert;
  onSelect: (alert: Alert) => void;
  isSelected: boolean;
}

export const NearbyIncidentCard: FC<NearbyIncidentCardProps> = ({ alert, onSelect, isSelected }) => {
  const isOfficial = alert.type === "official";
  const [timeAgo, setTimeAgo] = useState("");

  useEffect(() => {
    setTimeAgo(
        formatDistanceToNow(new Date(alert.timestamp), {
            addSuffix: true,
        })
    );
  }, [alert.timestamp]);

  return (
    <div
      className={cn(
          "cursor-pointer transition-all p-3 rounded-lg border",
          isSelected ? "bg-muted ring-2 ring-primary border-primary" : "bg-card hover:bg-muted/50"
      )}
      onClick={() => onSelect(alert)}
    >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-grow">
            <p className="text-sm font-semibold flex items-center gap-2 leading-snug">
                {isOfficial ? (
                    <OfficialIcon className="size-4 text-primary" />
                ) : (
                    <CommunityIcon className="size-4 text-accent-foreground" />
                )}
                {alert.title}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{timeAgo}</p>
          </div>
          <Badge variant={isOfficial ? "default" : "secondary"} className="text-xs shrink-0 rounded-md">
            {alert.category}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{alert.description}</p>
    </div>
  );
};
