
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ALERT_CATEGORIES, type AlertCategory } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";

const LOCAL_STORAGE_KEY = "voz-alerts-categories";

export function SettingsForm() {
  const [selectedCategories, setSelectedCategories] = useState<Set<AlertCategory>>(
    new Set(ALERT_CATEGORIES)
  );
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
            setSelectedCategories(new Set(parsed));
        }
      } catch (error) {
        console.error("Failed to parse categories from local storage", error);
      }
    }
  }, []);

  const handleCategoryChange = (category: AlertCategory, isSelected: boolean) => {
    setSelectedCategories((prev) => {
      const newSet = new Set(prev);
      if (isSelected) {
        newSet.add(category);
      } else {
        newSet.delete(category);
      }
      return newSet;
    });
  };
  
  const handleSaveChanges = () => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(Array.from(selectedCategories)));
    toast({
        title: "Settings Saved",
        description: "Your alert filter preferences have been updated.",
    });
    router.push('/');
  }

  return (
    <div className="space-y-8 max-w-md">
      <div>
        <h3 className="text-lg font-medium">Filter Alerts by Category</h3>
        <p className="text-sm text-muted-foreground">
          Select which types of alerts you want to see on the map and in your feed.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-x-8 gap-y-4">
        {ALERT_CATEGORIES.map((category) => (
          <div key={category} className="flex items-center space-x-3">
            <Checkbox
              id={category}
              checked={selectedCategories.has(category)}
              onCheckedChange={(checked) =>
                handleCategoryChange(category, !!checked)
              }
              className="size-5"
            />
            <Label
              htmlFor={category}
              className="text-base font-normal text-foreground"
            >
              {category}
            </Label>
          </div>
        ))}
      </div>
       <Button onClick={handleSaveChanges}>Save Changes</Button>
    </div>
  );
};
