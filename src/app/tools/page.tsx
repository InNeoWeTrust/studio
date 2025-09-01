
"use client";

import Link from 'next/link';
import { ArrowLeft, Image as ImageIcon, Youtube, Search, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ToolsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex items-center justify-between p-4 border-b shrink-0 sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/home">
              <ArrowLeft />
            </Link>
          </Button>
          <div className="flex items-center gap-3">
            <Wrench className="size-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold">Creator Tools</h1>
              <p className="text-xs text-muted-foreground">Your suite for content creation and optimization.</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
        </div>
      </main>
    </div>
  );
}
