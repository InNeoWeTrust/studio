
"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getGroupById, type Group } from '@/lib/groups-service';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Users, MapPin, ShieldCheck, PlusCircle, MessageSquare, Mic, Radio } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/hooks/use-auth';
import { joinGroup } from '@/lib/groups-service';
import { useToast } from '@/hooks/use-toast';

export default function GroupDetailPage() {
  const params = useParams();
  const groupId = params.id as string;
  const [group, setGroup] = useState<Group | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    const fetchGroup = async () => {
      setLoading(true);
      const fetchedGroup = await getGroupById(groupId);
      setGroup(fetchedGroup);
      setLoading(false);
    };

    if (groupId) {
      fetchGroup();
    }
  }, [groupId]);

  const handleJoinGroup = async () => {
    if (!user || !group) return;
    try {
      await joinGroup(user.uid, group.id);
      setGroup(prev => prev ? { ...prev, members: [...prev.members, user.uid] } : null);
      toast({
        title: "Joined Group",
        description: `You are now a member of ${group.name}.`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error Joining Group",
        description: "There was a problem joining this group. Please try again.",
      });
    }
  };

  const isMember = group && user && group.members.includes(user.uid);


  if (loading) {
    return <GroupDetailSkeleton />;
  }

  if (!group) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Group not found.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-background">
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
              <MapPin className="size-3" /> {group.location.city}
            </p>
          </div>
        </div>
        <Button onClick={handleJoinGroup} disabled={isMember}>
          {isMember ? 'Joined' : <><PlusCircle className="mr-2" />Join Group</>}
        </Button>
      </header>

      <main className="flex-1 overflow-y-auto">
        <ScrollArea className="h-full">
          <div className="relative h-64 w-full">
            <Image
              src={group.imageUrl || 'https://picsum.photos/800/300'}
              alt={group.name}
              fill
              className="object-cover"
              data-ai-hint="community people group"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          <div className="p-4 md:p-8 space-y-8">
            {/* Voice chat placeholder */}
            {group.chatEnabled && (
              <Card className="bg-primary/20 border-primary/50">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                         <CardTitle className="flex items-center gap-3 text-primary-foreground">
                            <Radio className="text-primary animate-pulse"/>
                            Live Voice Chat Active
                        </CardTitle>
                        <Button variant="default" disabled={!isMember}>
                            <Mic className="mr-2" />
                            Join Voice Chat
                        </Button>
                    </div>
                  </CardHeader>
                <CardContent>
                  <p className="font-semibold text-foreground mb-4">Weekly community check-in.</p>
                   <div className="flex items-center gap-4">
                        <p className="text-sm text-muted-foreground font-medium">Voice chat is available for members.</p>
                   </div>
                </CardContent>
              </Card>
            )}


            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                    <div className='space-y-2'>
                        <Badge variant="secondary">{group.category}</Badge>
                        <p className="text-muted-foreground">{group.description}</p>
                    </div>
                     {group.trustBadges.includes("verified") && (
                        <Badge variant="default" className="bg-primary text-primary-foreground text-sm py-1 px-3">
                            <ShieldCheck className="mr-1.5" />
                            Verified
                        </Badge>
                     )}
                </div>
                <Separator className="my-6" />
                <div className="flex items-center justify-around text-center">
                    <div>
                        <p className="text-2xl font-bold">{group.members.length.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Members</p>
                    </div>
                     <div>
                        <p className="text-2xl font-bold capitalize">{group.privacy}</p>
                        <p className="text-sm text-muted-foreground">Privacy</p>
                    </div>
                </div>
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                  <CardTitle>Bulletin Board</CardTitle>
                </CardHeader>
                <CardContent>
                  {isMember ? (
                      <div className="flex flex-col items-center text-center text-muted-foreground">
                          <MessageSquare className="size-12 mb-4" />
                          <h3 className="text-lg font-semibold text-foreground">Discussions Coming Soon</h3>
                          <p className="text-sm">Group posts and announcements will be available here.</p>
                      </div>
                  ) : (
                     <div className="flex flex-col items-center text-center text-muted-foreground">
                        <p>Join the group to view the bulletin board.</p>
                     </div>
                  )}
                </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </main>
    </div>
  );
}


const GroupDetailSkeleton = () => {
    return (
      <div className="flex flex-col h-screen">
        <header className="flex items-center justify-between p-4 border-b shrink-0">
          <div className="flex items-center gap-4">
            <Skeleton className="h-10 w-10 rounded-md" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-3 w-32" />
            </div>
          </div>
          <Skeleton className="h-10 w-28 rounded-md" />
        </header>
        <main className="flex-1 overflow-y-auto">
           <Skeleton className="h-64 w-full" />
           <div className="p-4 md:p-8 space-y-8">
                <Card>
                    <CardContent className="p-6 space-y-4">
                        <Skeleton className="h-6 w-1/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <Separator className="my-6" />
                        <div className="flex items-center justify-around">
                             <Skeleton className="h-10 w-1/4" />
                             <Skeleton className="h-10 w-1/4" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6">
                        <Skeleton className="h-24 w-full" />
                    </CardContent>
                </Card>
           </div>
        </main>
      </div>
    );
  };

    
