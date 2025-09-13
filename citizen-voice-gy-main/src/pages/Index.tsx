import { useState } from "react";
import { Header } from "@/components/Header";
import { FilterTabs } from "@/components/FilterTabs";
import { StruggleCard } from "@/components/StruggleCard";
import { BottomNavigation } from "@/components/BottomNavigation";
import { ResourcesWatch } from "@/pages/ResourcesWatch";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, MapPin } from "lucide-react";
import heroImage from "@/assets/civic-hero.jpg";

const sampleStruggles = [
  {
    id: "1",
    headline: "Poor Road Conditions Affecting Georgetown West",
    summary: "Multiple potholes and damaged road surfaces making transportation difficult for residents. This has been an ongoing issue for over 6 months.",
    category: "Infrastructure",
    location: "Georgetown, Region 4",
    verified: true,
    timeAgo: "2 hours ago",
    urgency: "high" as const,
  },
  {
    id: "2", 
    headline: "Water Supply Issues in New Amsterdam",
    summary: "Residents reporting inconsistent water supply affecting daily activities and business operations in the area.",
    category: "Infrastructure",
    location: "New Amsterdam, Region 6",
    verified: false,
    timeAgo: "5 hours ago",
    urgency: "medium" as const,
  },
  {
    id: "3",
    headline: "Inadequate Healthcare Facilities in Linden",
    summary: "Local clinic understaffed and lacking essential medical equipment. Community requesting government intervention.",
    category: "Health",
    location: "Linden, Region 10",
    verified: true,
    timeAgo: "1 day ago",
    urgency: "high" as const,
  },
  {
    id: "4",
    headline: "Public School Roof Leaks During Rainy Season",
    summary: "Students unable to attend classes due to severe roof leaks. School administration seeking urgent repairs.",
    category: "Education", 
    location: "Berbice, Region 5",
    verified: true,
    timeAgo: "2 days ago",
    urgency: "medium" as const,
  },
  {
    id: "5",
    headline: "Housing Development Delays in Region 3",
    summary: "Promised housing units still not completed after 18 months. Families waiting for relocation assistance.",
    category: "Housing",
    location: "Essequibo Islands, Region 3",
    verified: false,
    timeAgo: "3 days ago", 
    urgency: "low" as const,
  }
];

const Index = () => {
  const [currentView, setCurrentView] = useState("home");

  const handleNavigation = (tabId: string) => {
    setCurrentView(tabId);
  };

  const handleBackToHome = () => {
    setCurrentView("home");
  };

  if (currentView === "resources") {
    return <ResourcesWatch onBack={handleBackToHome} />;
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div 
          className="h-48 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-civic-blue/90 to-hope-teal/90" />
          <div className="relative z-10 flex flex-col justify-center h-full px-4 text-center">
            <h2 className="text-2xl font-bold text-white mb-2">
              Your Voice, Your Community
            </h2>
            <p className="text-civic-blue-foreground/90 text-sm mb-4">
              Report issues, track progress, build a stronger Guyana together
            </p>
            <Button className="mx-auto w-fit bg-action-orange hover:bg-action-orange/90 text-action-orange-foreground">
              Report an Issue
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="px-4 py-6 bg-card">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-civic-blue mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-lg font-bold">247</span>
            </div>
            <span className="text-xs text-muted-foreground">Active Issues</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-hope-teal mb-1">
              <Users className="w-4 h-4" />
              <span className="text-lg font-bold">1.2k</span>
            </div>
            <span className="text-xs text-muted-foreground">Citizens</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-action-orange mb-1">
              <MapPin className="w-4 h-4" />
              <span className="text-lg font-bold">10</span>
            </div>
            <span className="text-xs text-muted-foreground">Regions</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <FilterTabs />

      {/* Recent Activity Badge */}
      <div className="px-4 py-2">
        <Badge variant="outline" className="text-xs">
          <span className="w-2 h-2 bg-verified rounded-full mr-2"></span>
          5 new reports in the last 24 hours
        </Badge>
      </div>

      {/* Struggles Feed */}
      <div className="px-4">
        <h3 className="text-lg font-semibold mb-4 text-foreground">
          Community Reports
        </h3>
        
        {sampleStruggles.map((struggle) => (
          <StruggleCard
            key={struggle.id}
            {...struggle}
          />
        ))}
        
        <div className="text-center py-6">
          <Button variant="outline" className="w-full">
            Load More Reports
          </Button>
        </div>
      </div>

      <BottomNavigation onNavigate={handleNavigation} activeTab={currentView} />
    </div>
  );
};

export default Index;