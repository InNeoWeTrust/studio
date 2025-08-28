
"use client";

import { FC } from "react";
import Image from "next/image";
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
import type { CommunityGroup } from "@/lib/groups-data";

interface GroupCardProps {
  group: CommunityGroup;
}

export const GroupCard: FC<GroupCardProps> = ({ group }) => {
  const isVerified = group.isVerified;

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative aspect-[16/10]">
          <Image
            src={group.imageUrl}
            alt={group.name}
            fill
            className="object-cover"
            data-ai-hint="community people"
          />
           {isVerified && (
             <Badge variant="default" className="absolute top-2 right-2 bg-primary text-primary-foreground">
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
      <CardFooter className="flex items-center justify-between p-4 bg-muted/50 text-xs text-muted-foreground">
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
                <Users className="size-4" />
                <span>{group.memberCount.toLocaleString()} members</span>
            </div>
            <div className="flex items-center gap-1.5">
                <MapPin className="size-4" />
                <span>{group.location}</span>
            </div>
        </div>
        <Button size="sm" variant="outline">Join</Button>
      </CardFooter>
    </Card>
  );
};
