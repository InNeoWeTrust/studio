
"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Sun, Leaf, Users, Library, BarChart, CheckCircle, Share2, Globe, Car, Bolt, Recycle, MapPin, Newspaper, BookOpen, Handshake, Target, Gamepad } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { EcoTipCard } from '@/components/eco-tip-card';
import { MOCK_ECO_TIPS } from '@/lib/eco-tips-data';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { MOCK_NEWS_ARTICLES } from '@/lib/news-data';
import { NewsCard } from '@/components/news-card';

export default function OurEarthPage() {
    const [userPledges, setUserPledges] = useState([
        { id: 'p1', text: 'Reduce plastic use', progress: 60 },
        { id: 'p2', text: 'Bike to work twice a week', progress: 80 },
    ]);

    // State for Carbon Footprint Calculator
    const [milesDriven, setMilesDriven] = useState(100);
    const [electricityUsage, setElectricityUsage] = useState(75); // in USD
    const [wasteRecycling, setWasteRecycling] = useState(50); // percentage

    const environmentalNews = useMemo(() => {
        return MOCK_NEWS_ARTICLES.filter(article => article.category === 'Environment');
    }, []);

    const communityActions = [
        { id: 'ca1', title: 'Local Park Cleanup', location: 'Greenwood Park', date: 'This Saturday' },
        { id: 'ca2', title: 'Tree Planting Initiative', location: 'Citywide', date: 'All Month' },
        { id: 'ca3', title: 'E-Waste Drive', location: 'Community Center', date: 'Oct 25th' },
    ];

    const resourceLinks = [
        { id: 'rl1', name: 'Environmental Protection Agency (EPA)', url: 'https://www.epa.gov' },
        { id: 'rl2', name: 'NASA Climate Change', url: 'https://climate.nasa.gov' },
        { id: 'rl3', name: 'The Nature Conservancy', url: 'https://www.nature.org' },
    ];

    const carbonFootprint = useMemo(() => {
        const EMISSIONS_PER_MILE_DRIVEN = 0.404;
        const EMISSIONS_PER_DOLLAR_ELECTRICITY = 12.2;
        const AVG_US_WASTE_EMISSIONS = 600;
        const AVG_US_FOOTPRINT = 16000;

        const transportEmissions = milesDriven * 52 * EMISSIONS_PER_MILE_DRIVEN;
        const energyEmissions = electricityUsage * 12 * EMISSIONS_PER_DOLLAR_ELECTRICITY;
        const wasteEmissions = AVG_US_WASTE_EMISSIONS * (1 - (wasteRecycling / 100));

        const totalEmissions = transportEmissions + energyEmissions + wasteEmissions;
        const percentageOfAverage = Math.min(((totalEmissions / AVG_US_FOOTPRINT) * 100), 150);

        return {
            total: totalEmissions,
            transport: transportEmissions,
            energy: energyEmissions,
            waste: wasteEmissions,
            percentage: percentageOfAverage,
        };
    }, [milesDriven, electricityUsage, wasteRecycling]);


  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex items-center justify-between p-4 border-b shrink-0 sticky top-0 bg-background/95 backdrop-blur z-10">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/">
                        <ArrowLeft />
                    </Link>
                </Button>
                <div className="flex items-center gap-3">
                    <Globe className="size-8 text-primary" />
                    <div>
                        <h1 className="text-xl font-bold">Our Earth</h1>
                        <p className="text-xs text-muted-foreground">Your hub for climate action & awareness.</p>
                    </div>
                </div>
            </div>
        </header>

      <main className="flex-1 overflow-y-auto">
        <div className="relative h-64 w-full">
            <Image
                src="https://picsum.photos/seed/earth/1200/400"
                alt="Our Earth"
                fill
                className="object-cover"
                data-ai-hint="planet earth nature"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <h2 className="text-4xl font-bold text-white shadow-lg">Make a World of Difference</h2>
            </div>
        </div>

        <div className="p-4 md:p-8 space-y-8">
            <Tabs defaultValue="learn" className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
                    <TabsTrigger value="learn"><BookOpen className="mr-2"/>Learn</TabsTrigger>
                    <TabsTrigger value="act"><Handshake className="mr-2"/>Act</TabsTrigger>
                    <TabsTrigger value="track"><Target className="mr-2"/>Track</TabsTrigger>
                    <TabsTrigger value="play"><Gamepad className="mr-2"/>Play</TabsTrigger>
                </TabsList>

                {/* LEARN TAB */}
                <TabsContent value="learn" className="mt-6 space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle>Environmental News Feed</CardTitle>
                            <CardDescription>Curated articles on climate action, renewable energy, and sustainability.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6 md:grid-cols-2">
                            {environmentalNews.map(article => (
                                <NewsCard key={article.id} article={article} />
                            ))}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Daily Eco-Friendly Tips</CardTitle>
                            <CardDescription>Small changes, big impact. Here are some tips to live more sustainably.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {MOCK_ECO_TIPS.map(tip => (
                                <EcoTipCard key={tip.id} tip={tip} />
                            ))}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Guides & Articles</CardTitle>
                            <CardDescription>Learn more about sustainable practices and how you can make an impact.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Accordion type="single" collapsible className="w-full">
                                <AccordionItem value="item-1">
                                    <AccordionTrigger>Creating a Sustainable Home</AccordionTrigger>
                                    <AccordionContent className="prose prose-sm max-w-none dark:prose-invert">
                                        <p>Creating a sustainable home involves a combination of energy efficiency, water conservation, waste reduction, and mindful consumption.</p>
                                        <h4>Energy Efficiency</h4>
                                        <ul>
                                            <li>Replace old appliances with ENERGY STAR-rated models.</li>
                                            <li>Switch to LED or CFL light bulbs, which are more efficient and have longer lifespans.</li>
                                            <li>Install a smart thermostat to regulate heating and cooling based on your routine.</li>
                                            <li>Consider sourcing renewable energy by installing solar panels or choosing a provider that offers renewable options.</li>
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="item-2">
                                    <AccordionTrigger>Best Practices for Sustainability</AccordionTrigger>
                                    <AccordionContent className="prose prose-sm max-w-none dark:prose-invert">
                                        <p>Best sustainable practices span multiple sectors and involve a combination of technological innovation, behavioral change, and strategic planning.</p>
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* ACT TAB */}
                <TabsContent value="act" className="mt-6 space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle>Join a Community Action</CardTitle>
                            <CardDescription>Get involved in local and global projects to protect our planet.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {communityActions.map(action => (
                                <div key={action.id} className="p-4 border rounded-lg flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold">{action.title}</h3>
                                        <p className="text-sm text-muted-foreground">{action.location} - {action.date}</p>
                                    </div>
                                    <Button>Learn More</Button>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle>Resource Library</CardTitle>
                            <CardDescription>Explore verified organizations and resources leading the charge on climate action.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2">
                                {resourceLinks.map(link => (
                                    <li key={link.id}>
                                        <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </TabsContent>
                
                {/* TRACK TAB */}
                 <TabsContent value="track" className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    <Card>
                        <CardHeader>
                            <CardTitle>Carbon Footprint Calculator</CardTitle>
                            <CardDescription>Estimate your annual carbon footprint based on your lifestyle.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                           <div className="space-y-4">
                                <Label className="flex items-center gap-2"><Car /> Travel</Label>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <p className="text-sm text-muted-foreground">Average miles driven per week</p>
                                        <p className="font-bold text-primary">{milesDriven} mi</p>
                                    </div>
                                    <Slider value={[milesDriven]} onValueChange={(v) => setMilesDriven(v[0])} max={500} step={10}/>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <Label className="flex items-center gap-2"><Bolt /> Home Energy</Label>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <p className="text-sm text-muted-foreground">Average monthly electricity bill</p>
                                        <p className="font-bold text-primary">${electricityUsage}</p>
                                    </div>
                                    <Slider value={[electricityUsage]} onValueChange={(v) => setElectricityUsage(v[0])} max={500} step={5}/>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <Label className="flex items-center gap-2"><Recycle /> Waste</Label>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <p className="text-sm text-muted-foreground">Percentage of waste recycled</p>
                                        <p className="font-bold text-primary">{wasteRecycling}%</p>
                                    </div>
                                    <Slider value={[wasteRecycling]} onValueChange={(v) => setWasteRecycling(v[0])} max={100} step={5}/>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <div className="space-y-8">
                        <Card>
                             <CardHeader>
                                <CardTitle>Impact Dashboard</CardTitle>
                                <CardDescription>Your estimated annual footprint compared to the national average.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-col items-center justify-center p-6 bg-muted rounded-lg">
                                    <p className="text-sm text-muted-foreground">Est. Annual Footprint</p>
                                    <p className="text-5xl font-bold text-foreground my-2">{carbonFootprint.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                                    <p className="text-sm text-muted-foreground mb-4">kg of CO2</p>
                                    <Progress value={carbonFootprint.percentage} className="h-2"/>
                                    <p className="text-xs text-muted-foreground mt-2 text-center">
                                        That's about {Math.round(carbonFootprint.percentage)}% of the average American's footprint.
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>Your Pledges</CardTitle>
                                <CardDescription>Track your commitments to a more sustainable lifestyle.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {userPledges.map(pledge => (
                                    <div key={pledge.id}>
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="font-medium">{pledge.text}</p>
                                            <span className="text-sm font-bold text-primary">{pledge.progress}%</span>
                                        </div>
                                        <Progress value={pledge.progress} />
                                    </div>
                                ))}
                                <div className="flex justify-end">
                                    <Button variant="outline">Make a New Pledge</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
                
                {/* PLAY TAB - Placeholder */}
                <TabsContent value="play" className="mt-6">
                     <Card>
                        <CardHeader>
                            <CardTitle>Play & Discover</CardTitle>
                             <CardDescription>Engage with interactive games and quizzes to learn about sustainability in a fun new way.</CardDescription>
                        </CardHeader>
                        <CardContent className="text-center py-16 text-muted-foreground">
                           <Gamepad className="size-16 mx-auto mb-4" />
                           <h3 className="text-lg font-semibold">Coming Soon!</h3>
                           <p>Interactive games and challenges are on the way, including:</p>
                           <ul className="mt-4 space-y-1 list-disc list-inside text-left max-w-md mx-auto">
                               <li><b>Eco-Quizzes:</b> Test your knowledge and earn badges.</li>
                               <li><b>Trash Sorting Game:</b> Learn to recycle, compost, and dispose of waste correctly.</li>
                               <li><b>Plant a Virtual Tree:</b> Track your real-world eco-friendly habits.</li>
                               <li><b>Fix the City Simulation:</b> See the impact of your choices on a virtual city.</li>
                           </ul>
                        </CardContent>
                    </Card>
                </TabsContent>

            </Tabs>
        </div>
      </main>
    </div>
  );
}
