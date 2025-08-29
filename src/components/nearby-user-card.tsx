
"use client";

import { FC } from "react";
import { User } from "@/lib/users-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MessageCircle } from "lucide-react";

interface NearbyUserCardProps {
  user: User;
}

export const NearbyUserCard: FC<NearbyUserCardProps> = ({ user }) => {
  return (
    <div className="p-3 rounded-lg border bg-card flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold text-sm">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.distance} away</p>
            </div>
        </div>
        <div className="flex items-center gap-2">
            {user.isFriend && <Badge variant="secondary">Friend</Badge>}
             <Button variant="ghost" size="icon" className="h-8 w-8">
                <MessageCircle className="size-4" />
            </Button>
        </div>
    </div>
  );
};
