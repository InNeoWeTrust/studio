
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Gamepad } from 'lucide-react';

export function DailyChallengeCard() {
  return (
    <Card className="bg-primary/10 border-primary/20">
      <CardHeader className="p-3">
        <div className="flex items-center gap-3">
            <div className="p-2 bg-background rounded-lg">
                <Gamepad className="size-6 text-primary" />
            </div>
            <div>
                <CardTitle className="text-base">Daily Challenge</CardTitle>
                <CardDescription className="text-sm">
                    🌱 Plant a digital tree today!
                </CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent className="p-3 pt-0">
         <Button asChild className="w-full" size="sm">
          <Link href="/our-earth">Play Now</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
