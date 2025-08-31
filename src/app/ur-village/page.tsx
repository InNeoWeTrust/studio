
"use client";

import { useState, useMemo, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, SlidersHorizontal, List, Map, HeartHandshake, Home, Utensils, Stethoscope, Lightbulb, Baby, BookOpen, Banknote, Scale, LifeBuoy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from '@/components/ui/skeleton';
import { ResourceCard } from '@/components/resource-card';
import MapView from '@/components/map-view';
import type { Resource, ResourceCategory } from '@/lib/resources-data';
import { RESOURCE_CATEGORIES } from '@/lib/resources-data';
import { getAllResources } from '@/lib/resources-service';
import type { Alert } from '@/lib/types';


const categoryIcons: Record<ResourceCategory, React.ReactNode> = {
    'Food': <Utensils className="size-5" />,
    'Housing': <Home className="size-5" />,
    'Healthcare': <Stethoscope className="size-5" />,
    'Utilities': <Lightbulb className="size-5" />,
    'Childcare': <Baby className="size-5" />,
    'Education': <BookOpen className="size-5" />,
    'Financial Aid': <Banknote className="size-5" />,
    'Legal': <Scale className="size-5" />,
    'Disaster Relief': <LifeBuoy className="size-5" />,
};


export default function UrVillagePage() {
    const [allResources, setAllResources] = useState<Resource[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | 'all'>('all');
    const [selectedResource, setSelectedResource] = useState<Resource | null>(null);

    useEffect(() => {
        const fetchResources = async () => {
            setLoading(true);
            const resources = await getAllResources();
            setAllResources(resources);
            setLoading(false);
        };
        fetchResources();
    }, []);

    const handleResourceSelect = useCallback((resource: Resource) => {
        setSelectedResource(prev => (prev?.id === resource.id ? null : resource));
      }, []);

    const filteredResources = useMemo(() => {
        let resources = allResources;

        if (selectedCategory !== 'all') {
            resources = resources.filter(res => res.category === selectedCategory);
        }

        if (searchQuery) {
            resources = resources.filter(res => 
                res.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                res.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        return resources;
    }, [allResources, selectedCategory, searchQuery]);

    const resourceAlerts: Alert[] = useMemo(() => {
        return filteredResources.map(res => ({
            id: res.id,
            type: 'community',
            category: res.category,
            title: res.name,
            description: res.description,
            location: res.location,
            timestamp: new Date().toISOString(),
            source: res.category,
        }));
    }, [filteredResources]);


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
                        <HeartHandshake className="size-8 text-primary" />
                        <div>
                             <h1 className="text-xl font-bold">UR Village</h1>
                             <p className="text-xs text-muted-foreground">Local Resources for Families</p>
                        </div>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                    <div className="relative w-full max-w-xs">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                        <Input 
                            placeholder="Search by name, ZIP, city..."
                            className="pl-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Select value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as any)}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            {RESOURCE_CATEGORIES.map(cat => (
                                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                 </div>
            </header>

            <main className="flex-1 grid md:grid-cols-2 lg:grid-cols-[400px_1fr] overflow-hidden">
                {/* List View */}
                <div className="flex flex-col h-full border-r">
                    <div className="p-4 border-b">
                        <h2 className="font-bold text-lg">
                            {filteredResources.length} Resources Found
                        </h2>
                    </div>
                     <ScrollArea className="flex-1">
                        {loading ? (
                            <div className="p-4 space-y-4">
                                {Array.from({length: 5}).map((_, i) => <Skeleton key={i} className="h-32 w-full" />)}
                            </div>
                        ) : (
                             <div className="p-4 space-y-4">
                                {filteredResources.length > 0 ? (
                                    filteredResources.map(res => (
                                        <ResourceCard 
                                            key={res.id} 
                                            resource={res} 
                                            icon={categoryIcons[res.category]}
                                            onSelect={() => handleResourceSelect(res)}
                                            isSelected={selectedResource?.id === res.id}
                                        />
                                    ))
                                ) : (
                                    <div className="text-center text-muted-foreground py-16">
                                        <p>No resources found.</p>
                                        <p className="text-sm">Try adjusting your search or filters.</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </ScrollArea>
                </div>
                {/* Map View */}
                <div className="h-full bg-muted overflow-hidden">
                     <MapView 
                        alerts={resourceAlerts}
                        selectedAlert={selectedResource ? resourceAlerts.find(a => a.id === selectedResource.id) || null : null}
                        onMarkerClick={(alert) => {
                            const resource = allResources.find(r => r.id === alert.id);
                            if (resource) {
                                handleResourceSelect(resource);
                            }
                        }}
                        showFilters={false}
                    />
                </div>
            </main>
        </div>
    );
}
