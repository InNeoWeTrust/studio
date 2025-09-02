

"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Sun, Leaf, Users, Library, BarChart, CheckCircle, Share2, Globe, Car, Bolt, Recycle, MapPin, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { EcoTipCard } from '@/components/eco-tip-card';
import { MOCK_ECO_TIPS } from '@/lib/eco-tips-data';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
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

    // In a real app, this would be fetched from an API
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
        // Constants for calculation (approximations)
        const EMISSIONS_PER_MILE_DRIVEN = 0.404; // kg CO2 per mile (avg. passenger vehicle)
        const EMISSIONS_PER_DOLLAR_ELECTRICITY = 12.2; // kg CO2 per dollar spent (avg. US residential)
        const AVG_US_WASTE_EMISSIONS = 600; // kg CO2 per person per year from waste
        const AVG_US_FOOTPRINT = 16000; // kg CO2 per year

        const transportEmissions = milesDriven * 52 * EMISSIONS_PER_MILE_DRIVEN;
        const energyEmissions = electricityUsage * 12 * EMISSIONS_PER_DOLLAR_ELECTRICITY;
        // Assume linear reduction in waste emissions based on recycling percentage
        const wasteEmissions = AVG_US_WASTE_EMISSIONS * (1 - (wasteRecycling / 100));

        const totalEmissions = transportEmissions + energyEmissions + wasteEmissions; // in kg CO2 per year
        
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
            <Tabs defaultValue="tips" className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
                    <TabsTrigger value="tips"><Leaf className="mr-2"/>Eco-Friendly Tips</TabsTrigger>
                    <TabsTrigger value="actions"><Users className="mr-2"/>Community Actions</TabsTrigger>
                    <TabsTrigger value="calculator"><BarChart className="mr-2"/>Carbon Calculator</TabsTrigger>
                    <TabsTrigger value="pledges"><CheckCircle className="mr-2"/>Your Pledges</TabsTrigger>
                    <TabsTrigger value="news"><Newspaper className="mr-2"/>News & Maps</TabsTrigger>
                </TabsList>

                <TabsContent value="tips" className="mt-6">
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
                </TabsContent>

                <TabsContent value="actions" className="mt-6">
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
                </TabsContent>
                
                 <TabsContent value="calculator" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Carbon Footprint Calculator</CardTitle>
                            <CardDescription>Get a simple estimate of your annual carbon footprint based on your lifestyle.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <Label className="flex items-center gap-2"><Car /> Travel</Label>
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <p className="text-sm text-muted-foreground">Average miles driven per week</p>
                                            <p className="font-bold text-primary">{milesDriven} mi</p>
                                        </div>
                                        <Slider
                                            value={[milesDriven]}
                                            onValueChange={(value) => setMilesDriven(value[0])}
                                            max={500}
                                            step={10}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <Label className="flex items-center gap-2"><Bolt /> Home Energy</Label>
                                     <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <p className="text-sm text-muted-foreground">Average monthly electricity bill</p>
                                            <p className="font-bold text-primary">${electricityUsage}</p>
                                        </div>
                                        <Slider
                                            value={[electricityUsage]}
                                            onValueChange={(value) => setElectricityUsage(value[0])}
                                            max={500}
                                            step={5}
                                        />
                                    </div>
                                </div>
                                 <div className="space-y-4">
                                    <Label className="flex items-center gap-2"><Recycle /> Waste</Label>
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <p className="text-sm text-muted-foreground">Percentage of waste recycled</p>
                                            <p className="font-bold text-primary">{wasteRecycling}%</p>
                                        </div>
                                        <Slider
                                            value={[wasteRecycling]}
                                            onValueChange={(value) => setWasteRecycling(value[0])}
                                            max={100}
                                            step={5}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col items-center justify-center p-6 bg-muted rounded-lg">
                                <p className="text-sm text-muted-foreground">Your Estimated Annual Footprint</p>
                                <p className="text-5xl font-bold text-foreground my-2">{carbonFootprint.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                                <p className="text-sm text-muted-foreground mb-4">kg of CO2</p>
                                <Progress value={carbonFootprint.percentage} className="h-2"/>
                                <p className="text-xs text-muted-foreground mt-2 text-center">
                                    That's about {Math.round(carbonFootprint.percentage)}% of the average American's footprint.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="pledges" className="mt-6">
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
                </TabsContent>

                <TabsContent value="news" className="mt-6">
                    <div className="space-y-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Environmental News Feed</CardTitle>
                                <CardDescription>Curated articles and updates on climate action, renewable energy, and sustainability.</CardDescription>
                            </CardHeader>
                            <CardContent className="grid gap-6 md:grid-cols-2">
                                {environmentalNews.map(article => (
                                    <NewsCard key={article.id} article={article} />
                                ))}
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>Interactive Conservation Map</CardTitle>
                                <CardDescription>Explore pollution hotspots, conservation areas, and renewable energy projects.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                                    <div className="text-center text-muted-foreground">
                                        <MapPin className="size-12 mx-auto" />
                                        <p className="mt-4 font-semibold">Map feature coming soon</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>

            <Separator />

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
                                <h4>Water Conservation</h4>
                                <ul>
                                    <li>Install low-flow toilets, faucets, and showerheads.</li>
                                    <li>Harvest rainwater in barrels for non-potable uses like watering gardens.</li>
                                    <li>Turn off the tap while brushing teeth, take shorter showers, and fix leaks promptly.</li>
                                    <li>Run full laundry loads and use cold water to save water and energy.</li>
                                </ul>
                                 <h4>Waste Reduction</h4>
                                <ul>
                                    <li>Embrace the "Reduce, Reuse, Recycle" principle by minimizing single-use items.</li>
                                    <li>Compost organic waste to turn food scraps into nutrient-rich soil.</li>
                                    <li>When shopping, buy in bulk with minimal packaging and support local and organic food sources.</li>
                                </ul>
                                 <h4>Sustainable Design</h4>
                                <ul>
                                    <li>Smaller homes reduce material use and energy needs.</li>
                                    <li>Orient the home to maximize southern exposure for passive solar heating in winter.</li>
                                    <li>Use durable, low-maintenance, and locally sourced materials.</li>
                                    <li>Landscape with native, drought-resistant plants and use drip irrigation.</li>
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger>Best Practices for Sustainability</AccordionTrigger>
                            <AccordionContent className="prose prose-sm max-w-none dark:prose-invert">
                                <p>Best sustainable practices span multiple sectors and involve a combination of technological innovation, behavioral change, and strategic planning.</p>
                                <h4>For Businesses:</h4>
                                <ul>
                                    <li>Make sustainability a core mission and integrate eco-friendly design into products.</li>
                                    <li>Implement energy efficiency measures like LED lighting and improved insulation.</li>
                                    <li>Conduct sustainability audits and set formal, time-bound goals.</li>
                                    <li>Prioritize sustainable supply chains, reduce waste, and support remote work.</li>
                                </ul>
                                <h4>Systemic Innovations:</h4>
                                <ul>
                                    <li><strong>Waste Management:</strong> Cities can implement waste-to-energy plants (like in Sweden) or Zero Waste initiatives (like in South Korea).</li>
                                    <li><strong>Circular Economy:</strong> Models like in the Netherlands emphasize resource reuse and recycling.</li>
                                    <li><strong>Sustainable Construction:</strong> Buildings can integrate solar panels, rainwater harvesting, and vertical gardens.</li>
                                    <li><strong>Sustainable Agriculture:</strong> Practices like rotational grazing, minimum tillage, and precision farming improve soil health and reduce inputs.</li>
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger>Personal Actions for a Greener Lifestyle</AccordionTrigger>
                            <AccordionContent className="prose prose-sm max-w-none dark:prose-invert">
                                <ul>
                                    <li>Shop second-hand and use reusable containers and bags.</li>
                                    <li>Reduce meat consumption, particularly beef, to lower your carbon footprint.</li>
                                    <li>Meal plan, buy in bulk, and use a dishwasher (when full) to save water and energy.</li>
                                    <li>Compost food scraps and make homemade broths from bones.</li>
                                    <li>Choose energy-efficient appliances and fix home drafts with sealant.</li>
                                    <li>Support local farmers through CSAs and buy seasonal, organic produce.</li>
                                    <li>For transportation, prioritize biking, carpooling, and using public transit.</li>
                                    <li>Make your own cleaning products using natural ingredients like vinegar and baking soda to reduce chemical pollution.</li>
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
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

        </div>
      </main>
    </div>
  );
}
