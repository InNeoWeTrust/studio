
"use client";

import { useState, useEffect } from "react";
import Link from 'next/link';
import { ArrowLeft, CloudSun, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { WeatherAlertCard } from "@/components/weather-alert-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { NWSAlert } from "@/lib/weather-types";

export default function WeatherPage() {
    const [alerts, setAlerts] = useState<NWSAlert[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchWeatherAlerts = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await fetch('https://api.weather.gov/alerts/active');
                if (!response.ok) {
                    throw new Error(`Failed to fetch alerts: ${response.statusText}`);
                }
                const data = await response.json();
                setAlerts(data.features);
            } catch (err: any) {
                setError(err.message || "An unknown error occurred.");
                console.error("Error fetching NWS alerts:", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchWeatherAlerts();
    }, []);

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
                        <CloudSun className="size-8 text-primary" />
                        <div>
                             <h1 className="text-xl font-bold">Weather Alerts</h1>
                             <p className="text-xs text-muted-foreground">Live alerts from the National Weather Service.</p>
                        </div>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                     <Button variant="outline">
                        <SlidersHorizontal className="mr-2"/>
                        Filter
                    </Button>
                 </div>
            </header>

            <main className="flex-1 overflow-y-auto">
                <ScrollArea className="h-full">
                    <div className="p-4 md:p-8 grid gap-6">
                        {isLoading && Array.from({ length: 5 }).map((_, i) => (
                            <CardSkeleton key={i} />
                        ))}

                        {error && (
                             <Alert variant="destructive" className="m-4">
                                <AlertTitle>Fetch Error</AlertTitle>
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}

                        {!isLoading && !error && alerts.length === 0 && (
                            <div className="text-center text-muted-foreground py-16">
                                <p>No active weather alerts for the U.S. right now.</p>
                            </div>
                        )}
                        
                        {!isLoading && alerts.map((alert) => (
                            <WeatherAlertCard key={alert.id} alert={alert.properties} />
                        ))}
                    </div>
                </ScrollArea>
            </main>
        </div>
    );
}


const CardSkeleton = () => (
    <div className="p-4 border rounded-lg">
        <div className="flex justify-between items-center mb-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-5 w-16" />
        </div>
        <Skeleton className="h-4 w-1/2 mb-4" />
        <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
        </div>
        <div className="flex justify-between items-center mt-4">
             <Skeleton className="h-4 w-1/4" />
             <Skeleton className="h-8 w-8" />
        </div>
    </div>
);
