
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/icons';
import { BookOpen, CloudSun, GraduationCap, HeartHandshake, Home, Map, Newspaper, Shield, Users, Video } from 'lucide-react';

const features = [
    { href: "/map", icon: <Map className="size-8" />, title: "Live Map", description: "View real-time community and official alerts." },
    { href: "/detainee-finder", icon: <Shield className="size-8" />, title: "Detainee Finder", description: "Search public records for detainee information safely." },
    { href: "/education", icon: <GraduationCap className="size-8" />, title: "Education Hub", description: "Find scholarships, grants, and educational resources." },
    { href: "/groups", icon: <Users className="size-8" />, title: "Community Groups", description: "Connect with local groups and community members." },
    { href: "/learn", icon: <BookOpen className="size-8" />, title: "Learn A.I.", description: "Master AI concepts and coding with guided lessons." },
    { href: "/videos", icon: <Video className="size-8" />, title: "Live Videos", description: "Watch live streams from trusted community sources." },
    { href: "/news", icon: <Newspaper className="size-8" />, title: "News Hub", description: "Stay updated with the latest relevant news." },
    { href: "/our-earth", icon: <CloudSun className="size-8" />, title: "Our Earth", description: "Engage in climate action and awareness." },
    { href: "/ur-village", icon: <HeartHandshake className="size-8" />, title: "UR Village", description: "Access local resources for families and individuals." },
];

export default function HomeDashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
        <header className="flex items-center justify-between p-4 border-b shrink-0">
            <div className="flex items-center gap-3">
                <Logo className="size-10" />
                <div>
                    <h1 className="text-xl font-bold">Voz</h1>
                    <p className="text-xs text-muted-foreground">Your Voice. Your Safety. Our Community.</p>
                </div>
            </div>
            <Button asChild>
                <Link href="/map">
                    <Map className="mr-2" /> Go to Map
                </Link>
            </Button>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold tracking-tight">Welcome to Voz</h2>
                    <p className="text-lg text-muted-foreground mt-2">A real-time community safety and resource network.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature) => (
                        <Link key={feature.href} href={feature.href} className="flex">
                            <Card className="w-full transition-all hover:shadow-lg hover:-translate-y-1">
                                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                                        {feature.icon}
                                    </div>
                                    <div className="flex-1">
                                        <CardTitle>{feature.title}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription>{feature.description}</CardDescription>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
         <footer className="text-center p-4 text-sm text-muted-foreground border-t">
            Voz © {new Date().getFullYear()}
        </footer>
    </div>
  );
}
