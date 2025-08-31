
"use client";

import { useState, useEffect } from "react";
import Link from 'next/link';
import { ArrowLeft, Users, Search, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAllGroups, type Group } from "@/lib/groups-service";
import { GROUP_CATEGORIES } from "@/lib/groups-data";
import { GroupCard } from "@/components/group-card";
import { Skeleton } from "@/components/ui/skeleton";

// Define the official Voz group
const vozOfficialGroup: Group = {
    id: "voz_official",
    name: "Voz Official Community",
    category: "Official",
    description: "The official Voz community group where members receive updates, safety alerts, feature announcements, and opportunities to connect directly with the Voz team.",
    location: { city: "Global" },
    privacy: "public",
    imageUrl: "https://picsum.photos/seed/voz/600/400", // Placeholder image
    createdBy: "voz_admin_001",
    createdAt: new Date() as any, // This won't be displayed, so it's safe for client-side
    members: ['voz_admin_001'], // Start with admin
    admins: ["voz_admin_001"],
    trustBadges: ["verified"],
    chatEnabled: true,
};


export default function GroupsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [allGroups, setAllGroups] = useState<Group[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGroups = async () => {
            setLoading(true);
            const groups = await getAllGroups();
            setAllGroups(groups);
            setLoading(false);
        };
        fetchGroups();
    }, []);

    const filteredGroups = (category: string) => {
        let groupsToFilter = allGroups;

        // Add the official group to the "Activism" and a new "Official" tab
        if (category === "Official") {
            groupsToFilter = [vozOfficialGroup];
        } else if (category === "Activism") {
            // Let's prepend it to Activism as a featured group for visibility
            // but prevent duplicates if it's ever added to the DB.
            const filtered = allGroups.filter(g => g.id !== 'voz_official');
            groupsToFilter = [vozOfficialGroup, ...filtered];
        }

        return groupsToFilter.filter(
            (group) =>
                (category === "Official" ? group.category === "Official" : group.category.toLowerCase() === category.toLowerCase()) &&
                (group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                 group.description.toLowerCase().includes(searchQuery.toLowerCase()))
        );
    };

    const categories: readonly string[] = ["Official", ...GROUP_CATEGORIES];

    return (
        <div className="flex flex-col h-screen bg-background">
             <header className="flex items-center justify-between p-4 border-b shrink-0 gap-4">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/">
                            <ArrowLeft />
                        </Link>
                    </Button>
                    <div className="flex items-center gap-3">
                        <Users className="size-8 text-primary" />
                        <div>
                             <h1 className="text-xl font-bold">Community Groups</h1>
                             <p className="text-xs text-muted-foreground">Find and join local groups.</p>
                        </div>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                        <Input 
                            placeholder="Search groups..."
                            className="pl-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Button asChild>
                       <Link href="/groups/create">
                            <PlusCircle className="mr-2"/>
                            Create Group
                        </Link>
                    </Button>
                 </div>
            </header>

            <main className="flex-1 overflow-y-auto">
                 <Tabs defaultValue={"Official"} className="h-full flex flex-col">
                    <div className="p-4 border-b">
                        <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
                            {categories.map((category) => (
                                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                            ))}
                        </TabsList>
                    </div>
                    {loading ? (
                        <div className="p-4 md:p-8 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                           {Array.from({ length: 8 }).map((_, i) => <GroupCardSkeleton key={i} />)}
                        </div>
                    ) : (
                        categories.map((category) => (
                             <TabsContent key={category} value={category} className="flex-1 overflow-y-auto">
                                <ScrollArea className="h-full">
                                    <div className="p-4 md:p-8 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                        {filteredGroups(category).length > 0 ? (
                                            filteredGroups(category).map((group) => (
                                                <GroupCard key={group.id} group={group} />
                                            ))
                                        ) : (
                                            <div className="text-center text-muted-foreground py-16 col-span-full">
                                                <p>No groups found for this category.</p>
                                            </div>
                                        )}
                                    </div>
                                </ScrollArea>
                            </TabsContent>
                        ))
                    )}
                </Tabs>
            </main>
        </div>
    );
}


const GroupCardSkeleton = () => {
    return (
      <div className="flex flex-col h-full space-y-4">
        <Skeleton className="aspect-[16/10] w-full rounded-lg" />
        <div className="space-y-2 px-1">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
        </div>
        <div className="flex justify-between items-center px-1">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-8 w-1/4" />
        </div>
      </div>
    );
  };

