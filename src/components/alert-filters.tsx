"use client";

import type { FC } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ALERT_CATEGORIES, type AlertCategory } from "@/lib/data";

interface AlertFiltersProps {
  selectedCategories: Set<AlertCategory>;
  onCategoryChange: (category: AlertCategory, isSelected: boolean) => void;
}

export const AlertFilters: FC<AlertFiltersProps> = ({
  selectedCategories,
  onCategoryChange,
}) => {
  return (
    <div className="p-4">
      <h3 className="mb-4 text-sm font-semibold text-foreground">
        Filter Alerts
      </h3>
      <div className="grid grid-cols-2 gap-x-4 gap-y-3">
        {ALERT_CATEGORIES.map((category) => (
          <div key={category} className="flex items-center space-x-2">
            <Checkbox
              id={category}
              checked={selectedCategories.has(category)}
              onCheckedChange={(checked) =>
                onCategoryChange(category, !!checked)
              }
            />
            <Label
              htmlFor={category}
              className="text-sm font-normal text-muted-foreground"
            >
              {category}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
};
