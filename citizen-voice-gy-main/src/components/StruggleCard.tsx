import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { MapPin, CheckCircle, Clock, AlertTriangle } from "lucide-react";

interface StruggleCardProps {
  id: string;
  headline: string;
  summary: string;
  category: string;
  location: string;
  verified: boolean;
  timeAgo: string;
  urgency?: "low" | "medium" | "high";
}

const categoryColors = {
  Infrastructure: "bg-civic-blue text-civic-blue-foreground",
  Health: "bg-action-orange text-action-orange-foreground", 
  Housing: "bg-hope-teal text-hope-teal-foreground",
  Education: "bg-primary text-primary-foreground",
  Transportation: "bg-secondary text-secondary-foreground",
  Victimization: "bg-destructive text-destructive-foreground",
};

const urgencyIcons = {
  low: Clock,
  medium: AlertTriangle,
  high: AlertTriangle,
};

export const StruggleCard = ({
  headline,
  summary,
  category,
  location,
  verified,
  timeAgo,
  urgency = "medium"
}: StruggleCardProps) => {
  const UrgencyIcon = urgencyIcons[urgency];
  
  return (
    <Card className="p-4 mb-4 transition-all duration-300 hover:shadow-lg border-l-4 border-l-civic-blue">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Badge 
            className={categoryColors[category as keyof typeof categoryColors] || "bg-muted text-muted-foreground"}
          >
            {category}
          </Badge>
          {verified && (
            <div className="flex items-center gap-1 text-verified text-sm">
              <CheckCircle className="w-4 h-4" />
              <span className="text-xs font-medium">Verified</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1 text-muted-foreground text-xs">
          <UrgencyIcon className={`w-3 h-3 ${urgency === 'high' ? 'text-destructive' : urgency === 'medium' ? 'text-action-orange' : 'text-muted-foreground'}`} />
          <span>{timeAgo}</span>
        </div>
      </div>
      
      <h3 className="font-semibold text-foreground mb-2 text-lg leading-tight">
        {headline}
      </h3>
      
      <p className="text-muted-foreground text-sm mb-3 leading-relaxed">
        {summary}
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-muted-foreground text-xs">
          <MapPin className="w-3 h-3" />
          <span>{location}</span>
        </div>
        <button className="text-civic-blue text-sm font-medium hover:text-hope-teal transition-colors">
          Learn More
        </button>
      </div>
    </Card>
  );
};