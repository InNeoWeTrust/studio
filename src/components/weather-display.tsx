
"use client";

import { useState, useEffect } from 'react';
import { Skeleton } from './ui/skeleton';
import { Sun, Cloud, CloudRain, CloudSnow, CloudLightning, HelpCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const getWeatherIcon = (shortForecast: string) => {
    const forecast = shortForecast.toLowerCase();
    if (forecast.includes('sunny') || forecast.includes('clear')) return <Sun className="size-5 text-yellow-400" />;
    if (forecast.includes('rain') || forecast.includes('showers')) return <CloudRain className="size-5 text-blue-400" />;
    if (forecast.includes('thunderstorm')) return <CloudLightning className="size-5 text-purple-400" />;
    if (forecast.includes('snow')) return <CloudSnow className="size-5 text-white" />;
    if (forecast.includes('cloudy')) return <Cloud className="size-5 text-gray-400" />;
    return <HelpCircle className="size-5 text-gray-500" />;
};


export function WeatherDisplay() {
    const [weather, setWeather] = useState<{ temp: number; shortForecast: string } | null>(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchWeather = async (latitude: number, longitude: number) => {
            try {
                // 1. Get gridpoints from coordinates
                const pointsResponse = await fetch(`https://api.weather.gov/points/${latitude},${longitude}`);
                if (!pointsResponse.ok) throw new Error('Could not retrieve weather grid.');
                const pointsData = await pointsResponse.json();
                const forecastUrl = pointsData.properties.forecastHourly;

                // 2. Get hourly forecast from grid
                const forecastResponse = await fetch(forecastUrl);
                if (!forecastResponse.ok) throw new Error('Could not retrieve forecast.');
                const forecastData = await forecastResponse.json();

                // 3. Set weather state with the first period's data
                const currentForecast = forecastData.properties.periods[0];
                setWeather({
                    temp: currentForecast.temperature,
                    shortForecast: currentForecast.shortForecast,
                });
            } catch (error: any) {
                console.error("Weather fetch error:", error);
                // Don't toast on initial load error, as it might be a permissions issue.
            } finally {
                setLoading(false);
            }
        };

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    fetchWeather(position.coords.latitude, position.coords.longitude);
                },
                (error) => {
                    console.error("Geolocation error:", error);
                    // Only show toast if permission was explicitly denied
                    if (error.code === error.PERMISSION_DENIED) {
                         toast({
                            variant: "destructive",
                            title: "Location Access Denied",
                            description: "Weather cannot be shown without location access.",
                        });
                    }
                    setLoading(false);
                }
            );
        } else {
             toast({
                variant: "destructive",
                title: "Geolocation Not Supported",
                description: "Your browser does not support geolocation.",
            });
            setLoading(false);
        }
    }, [toast]);

    if (loading) {
        return (
            <div className="flex items-center gap-2">
                <Skeleton className="h-5 w-5 rounded-full" />
                <Skeleton className="h-4 w-10 group-data-[collapsible=icon]:hidden" />
            </div>
        );
    }

    if (!weather) {
        return null; // Don't show anything if weather couldn't be fetched
    }

    return (
        <div className="flex items-center gap-2 font-medium text-sm text-sidebar-foreground">
            {getWeatherIcon(weather.shortForecast)}
            <span className="group-data-[collapsible=icon]:hidden">{weather.temp}°F</span>
        </div>
    );
}
