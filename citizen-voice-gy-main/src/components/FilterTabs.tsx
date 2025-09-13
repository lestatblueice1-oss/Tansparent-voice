import { useState } from "react";
import { Badge } from "@/components/ui/badge";

const categories = [
  { label: "All", value: "all", count: 24 },
  { label: "Infrastructure", value: "infrastructure", count: 8 },
  { label: "Health", value: "health", count: 5 },
  { label: "Housing", value: "housing", count: 6 },
  { label: "Education", value: "education", count: 3 },
  { label: "Transportation", value: "transportation", count: 2 },
];

export const FilterTabs = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide">
      {categories.map((category) => (
        <button
          key={category.value}
          onClick={() => setActiveFilter(category.value)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
            activeFilter === category.value
              ? "bg-civic-blue text-civic-blue-foreground shadow-sm"
              : "bg-muted text-muted-foreground hover:bg-civic-blue-light hover:text-civic-blue"
          }`}
        >
          <span>{category.label}</span>
          <Badge 
            variant="secondary" 
            className={`text-xs ${
              activeFilter === category.value 
                ? "bg-civic-blue-foreground/20 text-civic-blue-foreground" 
                : "bg-foreground/10"
            }`}
          >
            {category.count}
          </Badge>
        </button>
      ))}
    </div>
  );
};