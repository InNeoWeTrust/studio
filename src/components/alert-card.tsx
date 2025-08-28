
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
    setTimeAgo(
      formatDistanceToNow(new Date(alert.timestamp), {
        addSuffix: true,
      })
    );
  }, [alert.timestamp]);

  return (
    <Card
      className="cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5"
      onClick={() => onSelect(alert)}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-grow">
            <CardTitle className="text-base font-bold flex items-center gap-2">
              {isOfficial ? (
                <OfficialIcon className="size-5 text-primary" />
              ) : (
                <CommunityIcon className="size-5 text-accent-foreground" />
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
      <CardContent>
        <p className="text-sm text-muted-foreground">{alert.description}</p>
      </CardContent>
    </Card>
  );
};
