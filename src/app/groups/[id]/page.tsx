
"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { MOCK_GROUPS, type CommunityGroup } from '@/lib/groups-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Users, MapPin, ShieldCheck, PlusCircle, MessageSquare } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function GroupDetailPage() {
  const params = useParams();
  const groupId = params.id as string;
  const [group, setGroup] = useState<CommunityGroup | null>(null);

  useEffect(() => {
    const foundGroup = MOCK_GROUPS.find((g) => g.id === groupId);
    setGroup(foundGroup || null);
  }, [groupId]);

  if (!group) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Group not found.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-muted/40">
      <header className="flex items-center justify-between p-4 border-b bg-background shrink-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/groups">
              <ArrowLeft />
            </Link>
          </Button>
          <div>
            <h1 className="text-xl font-bold">{group.name}</h1>
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <MapPin className="size-3" /> {group.location}
            </p>
          </div>
        </div>
        <Button>
          <PlusCircle className="mr-2" />
          Join Group
        </Button>
      </header>

      <main className="flex-1 overflow-y-auto">
        <ScrollArea className="h-full">
          <div className="relative h-64 w-full">
            <Image
              src={group.imageUrl}
              alt={group.name}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          <div className="p-4 md:p-8 space-y-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                    <div className='space-y-2'>
                        <Badge variant="secondary">{group.category}</Badge>
                        <p className="text-muted-foreground">{group.description}</p>
                    </div>
                     {group.isVerified && (
                        <Badge variant="default" className="bg-primary text-primary-foreground text-sm py-1 px-3">
                            <ShieldCheck className="mr-1.5" />
                            Verified Voice
                        </Badge>
                     )}
                </div>
                <Separator className="my-6" />
                <div className="flex items-center justify-around text-center">
                    <div>
                        <p className="text-2xl font-bold">{group.memberCount.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Members</p>
                    </div>
                     <div>
                        <p className="text-2xl font-bold">{group.privacy}</p>
                        <p className="text-sm text-muted-foreground">Privacy</p>
                    </div>
                </div>
              </CardContent>
            </Card>

            {/* Placeholder for future discussion/event features */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center text-muted-foreground">
                        <MessageSquare className="size-12 mb-4" />
                        <h3 className="text-lg font-semibold text-foreground">Discussions Coming Soon</h3>
                        <p className="text-sm">Event RSVPs, meetups, and discussion threads will be available here.</p>
                    </div>
                </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </main>
    </div>
  );
}
