
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BookOpen, CloudSun, GraduationCap, HeartHandshake, Home, Map, Newspaper, Shield, Users, Video } from 'lucide-react';
import { Logo } from './icons';
import { useAuth } from '@/hooks/use-auth';

const features = [
    {
        href: '/map', // This will link to a page we should probably create to host the map
        title: 'Community Map',
        description: 'View real-time alerts and incidents in your area.',
        icon: <Map className="size-8 text-primary" />
    },
    {
        href: '/news',
        title: 'News Hub',
        description: 'Stay updated with curated news and official announcements.',
        icon: <Newspaper className="size-8 text-primary" />
    },
    {
        href: '/groups',
        title: 'Community Groups',
        description: 'Find and join local groups to stay connected.',
        icon: <Users className="size-8 text-primary" />
    },
    {
        href: '/videos',
        title: 'Live Videos',
        description: 'Watch live streams from community reporters.',
        icon: <Video className="size-8 text-primary" />
    },
    {
        href: '/detainee-finder',
        title: 'Detainee Finder',
        description: 'Securely search for public detainee information.',
        icon: <Shield className="size-8 text-primary" />
    },
    {
        href: '/education',
        title: 'Education Hub',
        description: 'Find scholarships, grants, and educational resources.',
        icon: <GraduationCap className="size-8 text-primary" />
    },
     {
        href: '/ur-village',
        title: 'UR Village',
        description: 'Discover local resources for families and individuals.',
        icon: <HeartHandshake className="size-8 text-primary" />
    },
    {
        href: '/learn',
        title: 'Learn A.I.',
        description: 'Master AI concepts and coding with interactive lessons.',
        icon: <BookOpen className="size-8 text-primary" />
    },
    {
        href: '/our-earth',
        title: 'Our Earth',
        description: 'Engage in climate action and track your carbon footprint.',
        icon: <CloudSun className="size-8 text-primary" />
    },
];

const FeatureCard = ({ href, title, description, icon }: typeof features[0]) => (
    <Link href={href} className="block h-full">
        <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center gap-4">
                {icon}
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">{description}</p>
            </CardContent>
        </Card>
    </Link>
);


export default function HomeDashboard() {
    const { user } = useAuth();
    const userName = user?.isAnonymous ? "Community Member" : user?.displayName || user?.email || "Community Member";

    return (
        <div className="flex flex-col min-h-screen bg-background">
             <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
                <div className="container mx-auto flex h-16 items-center space-x-4 px-4 sm:justify-between sm:space-x-0">
                    <div className="flex gap-4 items-center">
                        <Logo className="size-10" />
                         <div>
                            <h1 className="text-2xl font-bold">Voz</h1>
                            <p className="text-xs text-muted-foreground">Your Voice. Your Safety. Our Community</p>
                        </div>
                    </div>
                     <div className="flex items-center justify-end space-x-4">
                        <nav className="flex items-center space-x-1">
                             <Button asChild>
                                <Link href="/map">Go to Map <ArrowRight className="ml-2" /></Link>
                            </Button>
                        </nav>
                    </div>
                </div>
            </header>
            <main className="flex-1">
                <div className="container mx-auto p-4 md:p-8">
                     <div className="space-y-2 mb-12">
                        <h2 className="text-3xl font-bold tracking-tighter">Welcome, {userName}!</h2>
                        <p className="text-muted-foreground md:text-xl">What would you like to do today?</p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => (
                            <FeatureCard key={feature.href} {...feature} />
                        ))}
                    </div>

                     <footer className="text-center text-sm text-muted-foreground pt-16">
                        <p>© {new Date().getFullYear()} Voz Alerts. All Rights Reserved.</p>
                    </footer>
                </div>
            </main>
        </div>
    );
}
