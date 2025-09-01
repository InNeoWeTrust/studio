
"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Link from 'next/link';
import { ArrowLeft, GraduationCap, Search, SlidersHorizontal, MapPin, Image as ImageIcon, Youtube, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SCHOLARSHIP_CATEGORIES, type ScholarshipCategory } from "@/lib/education-data";
import type { Scholarship } from "@/lib/education-data";
import { ScholarshipCard } from "@/components/scholarship-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { addMonths } from "date-fns";
import { findOpportunities } from "@/ai/flows/find-opportunities-flow";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { DiverseCollegesList } from "@/components/diverse-colleges-list";

const LOCAL_STORAGE_KEY_PROFILE = "voz-user-profile";
const EDUCATION_TABS = [...SCHOLARSHIP_CATEGORIES, "Tools"] as const;
type EducationTab = typeof EDUCATION_TABS[number];

export default function EducationPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
    const [sortBy, setSortBy] = useState("relevance");
    const [allOpportunities, setAllOpportunities] = useState<Scholarship[]>([]);
    const [allTags, setAllTags] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const [userProfile, setUserProfile] = useState({
        educationLevel: "",
        fieldOfStudy: "",
        location: ""
    });

    const loadOpportunities = useCallback(async () => {
        setLoading(true);
        try {
            // Fetch opportunities from our API endpoint
            const response = await fetch('/api/opportunities');
            if (!response.ok) {
                throw new Error('Failed to fetch opportunities');
            }
            const allFetchedOpportunities: Scholarship[] = await response.json();
            
            // Dynamically create the list of all available tags from the data
            const uniqueTags = [...new Set(allFetchedOpportunities.flatMap(s => s.tags))];
            setAllTags(uniqueTags);

            // The AI flow is used to rank the opportunities based on the user's profile.
            const result = await findOpportunities({
                userProfile,
                allOpportunities: allFetchedOpportunities
            });
            
            // Set the state with the AI-ranked list.
            setAllOpportunities(result.recommended);

        } catch (error) {
            console.error("Error fetching opportunities:", error);
            // Fallback to an empty list if API fails.
            setAllOpportunities([]); 
        } finally {
            setLoading(false);
        }
    }, [userProfile]);


    useEffect(() => {
        // Load user profile from local storage
        const storedProfile = localStorage.getItem(LOCAL_STORAGE_KEY_PROFILE);
        if (storedProfile) {
            try {
                const parsed = JSON.parse(storedProfile);
                setUserProfile(parsed);
            } catch (error) {
                console.error("Failed to parse profile from local storage", error);
            }
        }
    }, []);

    useEffect(() => {
        loadOpportunities();
    }, [loadOpportunities]);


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

    const filteredAndSortedScholarships = (category: ScholarshipCategory): Scholarship[] => {
        let items: Scholarship[] = allOpportunities.filter(item => item.category === category);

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

        // Sort (relevance is the default from the AI)
        if (sortBy !== 'relevance') {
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
        }

        return items;
    };

    const renderScholarshipGrid = (category: EducationTab) => {
        if (loading && category !== 'Tools') {
            return (
                <div className="p-4 md:p-8 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {Array.from({length: 6}).map((_, i) => <Skeleton key={i} className="h-96 w-full" />)}
                </div>
            )
        }
        
        if (category === 'Higher EDU') {
            return (
                 <div className="space-y-8 p-4 md:p-8">
                     <DiverseCollegesList />
                 </div>
            )
        }

        if (category === 'Tools') {
            return (
                <div className="p-4 md:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card className="flex flex-col">
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <ImageIcon className="size-8 text-primary" />
                                <CardTitle>Image Editor</CardTitle>
                            </div>
                            <CardDescription>A powerful in-app tool for quick edits, resizing, and filters.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                <li>Crop & Resize</li>
                                <li>Apply Filters</li>
                                <li>Add Text & Stickers</li>
                            </ul>
                        </CardContent>
                        <CardContent>
                            <Button className="w-full" disabled>Coming Soon</Button>
                        </CardContent>
                    </Card>
                     <Card className="flex flex-col">
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <Youtube className="size-8 text-destructive" />
                                <CardTitle>YouTube Manager</CardTitle>
                            </div>
                            <CardDescription>Manage your channel, analyze video performance, and find content ideas.</CardDescription>
                        </CardHeader>
                         <CardContent className="flex-1">
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                <li>View Analytics</li>
                                <li>Keyword Research</li>
                                <li>Comment Management</li>
                            </ul>
                        </CardContent>
                        <CardContent>
                            <Button className="w-full" disabled>Coming Soon</Button>
                        </CardContent>
                    </Card>
                     <Card className="flex flex-col">
                        <CardHeader>
                             <div className="flex items-center gap-4">
                                <Search className="size-8 text-accent" />
                                <CardTitle>SEO Toolkit</CardTitle>
                            </div>
                            <CardDescription>Boost your online presence with a suite of essential SEO tools.</CardDescription>
                        </CardHeader>
                         <CardContent className="flex-1">
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                <li>Keyword Rank Checker</li>
                                <li>Backlink Analyzer</li>
                                <li>Website Audit</li>
                            </ul>
                        </CardContent>
                        <CardContent>
                           <Button className="w-full" disabled>Coming Soon</Button>
                        </CardContent>
                    </Card>
                </div>
            )
        }
        
        const scholarships = filteredAndSortedScholarships(category as ScholarshipCategory);
        
        return (
            <div className="space-y-8 p-4 md:p-8">
                {scholarships.length > 0 ? (
                    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        {scholarships.map((item) => (
                            <ScholarshipCard key={item.id} item={item} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-muted-foreground py-16 col-span-full">
                        <p>No opportunities found for this category or matching your filters.</p>
                    </div>
                )}
            </div>
        )
    }

    return (
        <div className="flex flex-col h-full bg-background">
             <header className="flex items-center justify-between p-4 border-b shrink-0 gap-4">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                        <GraduationCap className="size-8 text-primary" />
                        <div>
                             <h1 className="text-xl font-bold">Education Hub</h1>
                             <p className="text-xs text-muted-foreground">Find scholarships, grants, and more.</p>
                        </div>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                    <Button variant="outline" asChild>
                        <Link href="/">
                            <MapPin className="mr-2"/>
                            Map
                        </Link>
                    </Button>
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
                            <SelectItem value="relevance">Sort by Relevance</SelectItem>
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
                        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7">
                            {EDUCATION_TABS.map((category) => (
                                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                            ))}
                        </TabsList>
                    </div>
                    {EDUCATION_TABS.map((category) => (
                         <TabsContent key={category} value={category} className="flex-1 overflow-y-auto">
                            <ScrollArea className="h-full">
                               {renderScholarshipGrid(category)}
                            </ScrollArea>
                        </TabsContent>
                    ))}
                </Tabs>
            </main>
        </div>
    );
}
