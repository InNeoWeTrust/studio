
"use client";

import { useState, useMemo } from "react";
import Link from 'next/link';
import { ArrowLeft, GraduationCap, Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MOCK_SCHOLARSHIPS, SCHOLARSHIP_CATEGORIES, type ScholarshipCategory } from "@/lib/education-data";
import type { Scholarship } from "@/lib/education-data";
import { ScholarshipCard } from "@/components/scholarship-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { addMonths, format } from "date-fns";

export default function EducationPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
    const [sortBy, setSortBy] = useState("deadline");

    const allTags = useMemo(() => [...new Set(MOCK_SCHOLARSHIPS.flatMap(s => s.tags))], []);

    const handleTagToggle = (tag: string) => {
        setSelectedTags(prev => {
            const newSet = new Set(prev);
            if (newSet.has(tag)) {
                newSet.delete(tag);
            } else {
                newSet.add(tag);
            }
            return newSet;
        });
    };

    const getDeadline = (item: Scholarship) => {
        return addMonths(new Date(), item.deadlineMonths).getTime();
    }

    const filteredScholarships = (category: ScholarshipCategory): Scholarship[] => {
        let items: Scholarship[] = MOCK_SCHOLARSHIPS.filter(item => item.category === category);

        // Filter by search query
        if (searchQuery) {
            items = items.filter(
                item =>
                    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Filter by tags
        if (selectedTags.size > 0) {
            items = items.filter(item =>
                item.tags.some(tag => selectedTags.has(tag))
            );
        }

        // Sort
        items.sort((a, b) => {
            if (sortBy === 'amount') {
                return b.amount - a.amount;
            }
            if (sortBy === 'location') {
                return a.location.localeCompare(b.location);
            }
            // Default to deadline
            return getDeadline(a) - getDeadline(b);
        });

        return items;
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
                        <GraduationCap className="size-8 text-primary" />
                        <div>
                             <h1 className="text-xl font-bold">Education Hub</h1>
                             <p className="text-xs text-muted-foreground">Find scholarships, grants, and more.</p>
                        </div>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                        <Input 
                            placeholder="Search opportunities..."
                            className="pl-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                           <Button variant="outline">
                                <SlidersHorizontal className="mr-2"/>
                                Filter by Tag
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuLabel>Filter by Tag</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {allTags.map(tag => (
                                <DropdownMenuCheckboxItem key={tag} checked={selectedTags.has(tag)} onCheckedChange={() => handleTagToggle(tag)}>
                                    {tag}
                                </DropdownMenuCheckboxItem>
                            ))}
                        </DropdownMenuContent>
                     </DropdownMenu>
                    <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Sort by..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="deadline">Sort by Deadline</SelectItem>
                            <SelectItem value="amount">Sort by Amount</SelectItem>
                            <SelectItem value="location">Sort by Location</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
            </header>

            <main className="flex-1 overflow-y-auto">
                 <Tabs defaultValue={SCHOLARSHIP_CATEGORIES[0]} className="h-full flex flex-col">
                    <div className="p-4 border-b">
                        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
                            {SCHOLARSHIP_CATEGORIES.map((category) => (
                                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                            ))}
                        </TabsList>
                    </div>
                    {SCHOLARSHIP_CATEGORIES.map((category) => (
                         <TabsContent key={category} value={category} className="flex-1 overflow-y-auto">
                            <ScrollArea className="h-full">
                                <div className="p-4 md:p-8 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                                    {filteredScholarships(category).length > 0 ? (
                                        filteredScholarships(category).map((item) => (
                                            <ScholarshipCard key={item.id} item={item} />
                                        ))
                                    ) : (
                                        <div className="text-center text-muted-foreground py-16 col-span-full">
                                            <p>No opportunities found for this category or matching your filters.</p>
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
