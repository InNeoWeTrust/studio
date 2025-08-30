
"use client";

import { FC } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, MapPin, ShieldCheck } from "lucide-react";
import type { Group } from "@/lib/groups-service";
import { ShareButton } from "./share-button";

interface GroupCardProps {
  group: Group;
}

export const GroupCard: FC<GroupCardProps> = ({ group }) => {
  const isVerified = group.trustBadges.includes("verified");

  const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}/groups/${group.id}` : '';
  const shareText = `Join the "${group.name}" group on Voz Alerts to stay connected with the ${group.location.city} community.`;


  return (
     <Link href={`/groups/${group.id}`} className="flex flex-col h-full">
        <Card className="flex flex-col flex-1 overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
          <CardHeader className="p-0">
            <div className="relative aspect-[16/10]">
              <Image
                src={group.imageUrl || 'https://picsum.photos/600/400'}
                alt={group.name}
                fill
                className="object-cover"
                data-ai-hint="community people"
              />
               {isVerified && (
                 <Badge variant="default" className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs">
                    <ShieldCheck className="mr-1.5 size-3" />
                    Verified
                </Badge>
               )}
            </div>
          </CardHeader>
          <CardContent className="p-4 flex-1">
            <Badge variant="secondary" className="mb-2">{group.category}</Badge>
            <CardTitle className="text-lg font-bold leading-tight">{group.name}</CardTitle>
            <CardDescription className="mt-2 text-sm line-clamp-2">{group.description}</CardDescription>
          </CardContent>
          <CardFooter className="flex items-center justify-between p-4 bg-muted/50 mt-auto">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Users className="size-4" />
                <span>{group.members.length.toLocaleString()}</span>
                <span className="text-muted-foreground/50 mx-1">|</span>
                <MapPin className="size-4" />
                <span>{group.location.city}</span>
            </div>
            <div className="flex items-center gap-1">
                <ShareButton title={group.name} text={shareText} url={shareUrl} size="sm" variant="ghost" />
                <Button size="sm" variant="outline" onClick={(e) => e.preventDefault()}>Join</Button>
            </div>
          </CardFooter>
        </Card>
    </Link>
  );
};

    