
"use client";

import { useState } from "react";
import Link from 'next/link';
import { ArrowLeft, Users, Search, PlusCircle } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MOCK_GROUPS, GROUP_CATEGORIES, type GroupCategory } from "@/lib/groups-data";
import { GroupCard } from "@/components/group-card";

export default function GroupsPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredGroups = (category: GroupCategory) => {
        return MOCK_GROUPS.filter(
            (group) =>
                group.category === category &&
                (group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                 group.description.toLowerCase().includes(searchQuery.toLowerCase()))
        );
    };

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
                    <Button>
                        <PlusCircle className="mr-2"/>
                        Create Group
                    </Button>
                 </div>
            </header>

            <main className="flex-1 overflow-y-auto">
                 <Tabs defaultValue={GROUP_CATEGORIES[0]} className="h-full flex flex-col">
                    <div className="p-4 border-b">
                        <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                            {GROUP_CATEGORIES.map((category) => (
                                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                            ))}
                        </TabsList>
                    </div>
                    {GROUP_CATEGORIES.map((category) => (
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
                    ))}
                </Tabs>
            </main>
        </div>
    );
}
