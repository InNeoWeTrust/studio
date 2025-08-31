
"use client";

import type { FC } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Share2 } from "lucide-react";
import { ShareButton } from "./share-button";
import type { EcoTip } from "@/lib/eco-tips-data";

interface EcoTipCardProps {
  tip: EcoTip;
}

export const EcoTipCard: FC<EcoTipCardProps> = ({ tip }) => {
    const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}/our-earth#${tip.id}` : '';
    const shareText = `Eco-Tip from Voz: ${tip.title}`;


  return (
    <Card className="flex flex-col">
      <CardHeader>
        <Badge variant="secondary" className="w-fit mb-2">{tip.category}</Badge>
        <CardTitle className="text-base font-bold">{tip.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground">{tip.description}</p>
      </CardContent>
      <CardFooter className="flex justify-end gap-2 bg-muted/50 p-3">
         <ShareButton 
            title={tip.title}
            text={shareText}
            url={shareUrl}
            size="sm"
            variant="ghost"
         >
             <Share2 className="mr-2" />
             Share Tip
        </ShareButton>
        <Button size="sm">Learn More</Button>
      </CardFooter>
    </Card>
  );
};
