
"use client";

import { FC } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShareButton } from "./share-button";
import { AlertTriangle, Info, Wind } from "lucide-react";
import { format } from "date-fns";
import type { NWSAlertProperties } from "@/lib/weather-types";

interface WeatherAlertCardProps {
  alert: NWSAlertProperties;
}

const severityStyles = {
    "Severe": "border-red-500/50 bg-red-500/10 text-red-700 dark:text-red-300",
    "Moderate": "border-yellow-500/50 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300",
    "Minor": "border-blue-500/50 bg-blue-500/10 text-blue-700 dark:text-blue-300",
    "Unknown": "border-muted-foreground/50 bg-muted/50",
};

const severityIcons = {
    "Severe": <AlertTriangle className="size-5 text-red-500" />,
    "Moderate": <Wind className="size-5 text-yellow-500" />,
    "Minor": <Info className="size-5 text-blue-500" />,
    "Unknown": <Info className="size-5" />,
}


export const WeatherAlertCard: FC<WeatherAlertCardProps> = ({ alert }) => {
  const severity = alert.severity || "Unknown";
  const cardClass = severityStyles[severity as keyof typeof severityStyles] || severityStyles.Unknown;
  const severityIcon = severityIcons[severity as keyof typeof severityIcons] || severityIcons.Unknown;
  
  const shareUrl = alert.id; // NWS provides a permalink URL
  const shareText = `Weather Alert: ${alert.event} for ${alert.areaDesc}. #VozAlerts`;

  return (
    <Card className={cardClass}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            {severityIcon}
            <div>
              <CardTitle className="text-lg font-bold">{alert.event}</CardTitle>
              <CardDescription className="text-sm font-medium mt-1">
                {alert.areaDesc}
              </CardDescription>
            </div>
          </div>
           <Badge variant={severity === "Severe" ? "destructive" : "secondary"}>
                {alert.severity}
            </Badge>
        </div>
      </CardHeader>
      <CardContent>
          <p className="text-sm text-muted-foreground">{alert.description}</p>
          {alert.instruction && (
            <div className="mt-4 p-3 rounded-md bg-background/50 border border-border">
                <h4 className="font-semibold mb-2">Instructions:</h4>
                <p className="text-sm font-medium text-foreground whitespace-pre-wrap">{alert.instruction}</p>
            </div>
          )}
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-transparent py-3 px-6">
        <div className="text-xs text-muted-foreground font-semibold">
           <p>Effective: {format(new Date(alert.effective), "PPp")}</p>
           <p>Expires: {format(new Date(alert.expires), "PPp")}</p>
        </div>
        <ShareButton
            title={alert.headline || alert.event}
            text={shareText}
            url={shareUrl}
            variant="outline"
            size="icon"
            className="h-8 w-8"
        />
      </CardFooter>
    </Card>
  );
};
