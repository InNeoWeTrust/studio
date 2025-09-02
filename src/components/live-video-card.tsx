
"use client";

import { FC, useState, useEffect } from "react";
import Image from "next/image";
import { LiveVideo } from "@/lib/videos-data";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Eye, MapPin, Award } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ShareButton } from "./share-button";
import { cn } from "@/lib/utils";

interface LiveVideoCardProps {
  video: LiveVideo;
}

export const LiveVideoCard: FC<LiveVideoCardProps> = ({ video }) => {
  const [timeAgo, setTimeAgo] = useState("");

  useEffect(() => {
    setTimeAgo(
        formatDistanceToNow(new Date(video.timestamp), {
            addSuffix: true,
        })
    );
  }, [video.timestamp]);

  const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}/videos?v=${video.id}` : '';
  const shareText = `Watch live: ${video.title} happening now in ${video.location.name}. Stay informed with Voz Alerts.`;

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative aspect-video">
          <Image
            src={video.thumbnailUrl}
            alt={video.title}
            fill
            className="object-cover"
            data-ai-hint="protest march"
          />
          <div className="absolute top-2 left-2 flex items-center gap-2">
            {video.status === 'live' ? (
                 <Badge variant="destructive" className="animate-pulse">
                    LIVE
                </Badge>
            ) : (
                <Badge variant="secondary">
                    RECENT
                </Badge>
            )}
             <Badge variant="secondary" className="bg-black/50 text-white backdrop-blur-sm">
                <Eye className="mr-1.5 size-3" />
                {video.viewerCount.toLocaleString()}
            </Badge>
          </div>
           <div className="absolute top-2 right-2">
            <ShareButton 
                title={video.title}
                text={shareText}
                url={shareUrl}
                size="sm"
                className="bg-black/50 text-white hover:bg-white/30"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-1">
        <Badge variant="outline" className="mb-2">{video.category}</Badge>
        <CardTitle className="text-base font-bold leading-tight">{video.title}</CardTitle>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 bg-muted/50">
        <div className="flex items-center gap-3">
           <Avatar className="h-8 w-8">
                <AvatarImage src={video.streamer.avatarUrl} alt={video.streamer.name} />
                <AvatarFallback>{video.streamer.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                 <p className="text-sm font-semibold">{video.streamer.name}</p>
                 <p className="text-xs text-muted-foreground">{timeAgo || '...'}</p>
            </div>
        </div>
        {video.streamer.trustScore && (
            <div className="flex items-center gap-1 text-primary">
                <Award className="size-4" />
                <span className="text-sm font-bold">{video.streamer.trustScore}</span>
            </div>
        )}
      </CardFooter>
    </Card>
  );
};
