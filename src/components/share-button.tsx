
"use client";

import { FC } from "react";
import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface ShareButtonProps {
  title: string;
  text: string;
  url: string;
  size?: "sm" | "icon" | "default" | "lg" | null;
  variant?: "link" | "default" | "destructive" | "outline" | "secondary" | "ghost" | null;
  className?: string;
}

export const ShareButton: FC<ShareButtonProps> = ({ title, text, url, size="icon", variant="ghost", className }) => {
  const { toast } = useToast();

  const handleShare = async () => {
    if (typeof window !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: text,
          url: url,
        });
      } catch (error) {
        console.error("Error sharing:", error);
        // Don't show an error toast if the user cancels the share dialog
        if ((error as DOMException)?.name !== 'AbortError') {
             toast({
                variant: "destructive",
                title: "Error",
                description: "Could not share content.",
            });
        }
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      try {
        await navigator.clipboard.writeText(url);
        toast({
          title: "Link Copied",
          description: "The link has been copied to your clipboard.",
        });
      } catch (error) {
        console.error("Error copying to clipboard:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not copy link to clipboard.",
        });
      }
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleShare}
      className={className}
      aria-label="Share"
    >
      <Share2 className="size-4" />
    </Button>
  );
};
