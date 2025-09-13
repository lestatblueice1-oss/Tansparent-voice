import { useState } from "react";
import { Header } from "@/components/Header";
import { BottomNavigation } from "@/components/BottomNavigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, TrendingUp, Calendar, RefreshCw } from "lucide-react";
import { useResources } from "@/hooks/useResources";

const resourceCategories = [
  "All", "Oil & Gas", "Mining", "Agriculture", "Logging"
];

interface ResourcesWatchProps {
  onBack: () => void;
}

export const ResourcesWatch = ({ onBack }: ResourcesWatchProps) => {
  const [activeFilter, setActiveFilter] = useState("All");
  const { resources, loading, syncing, syncResources } = useResources();

  const filteredResources = activeFilter === "All" 
    ? resources 
    : resources.filter(resource => resource.category === activeFilter);

  const formatResourceData = (resourceData: any) => {
    if (!resourceData) return {};
    
    // Handle different data structures from APIs
    const data: Record<string, string> = {};
    
    if (resourceData.bpd) {
      data['Production'] = `${resourceData.bpd.toLocaleString()} bpd`;
    }
    if (resourceData.profit) {
      data['Revenue'] = `$${(resourceData.profit / 1000000).toFixed(1)}M`;
    }
    if (resourceData.price_per_ounce) {
      data['Gold Price'] = `$${resourceData.price_per_ounce}/oz`;
    }
    if (resourceData.production_oz) {
      data['Production'] = `${resourceData.production_oz} oz`;
    }
    if (resourceData.production_tons) {
      data['Output'] = `${resourceData.production_tons.toLocaleString()} tons`;
    }
    if (resourceData.export_value) {
      data['Export Value'] = `$${(resourceData.export_value / 1000000).toFixed(1)}M`;
    }
    if (resourceData.jobs_created) {
      data['Jobs'] = `${resourceData.jobs_created.toLocaleString()}`;
    }
    if (resourceData.farmers_count) {
      data['Farmers'] = `${resourceData.farmers_count.toLocaleString()}`;
    }
    if (resourceData.volume_cubic_meters) {
      data['Volume'] = `${resourceData.volume_cubic_meters.toLocaleString()} m³`;
    }
    if (resourceData.concession_area_hectares) {
      data['Area'] = `${resourceData.concession_area_hectares.toLocaleString()} ha`;
    }
    
    return data;
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Resources Watch" showBack onBack={onBack} />
      
      {/* Filter Tabs */}
      <div className="sticky top-16 z-30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="flex overflow-x-auto px-4 py-3 gap-2 scrollbar-hide">
          {resourceCategories.map((category) => (
            <Button
              key={category}
              variant={activeFilter === category ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(category)}
              className={`whitespace-nowrap transition-all duration-200 ${
                activeFilter === category
                  ? "bg-civic-blue text-civic-blue-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="px-4 py-6 bg-card">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-civic-blue mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-lg font-bold">{resources.length}</span>
            </div>
            <span className="text-xs text-muted-foreground">Live Resources</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-hope-teal mb-1">
              <MapPin className="w-4 h-4" />
              <span className="text-lg font-bold">{new Set(resources.map(r => r.category)).size}</span>
            </div>
            <span className="text-xs text-muted-foreground">Categories</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-action-orange mb-1">
              <Calendar className="w-4 h-4" />
              <span className="text-lg font-bold">
                {resources.filter(r => {
                  const dayAgo = new Date();
                  dayAgo.setDate(dayAgo.getDate() - 1);
                  return new Date(r.updated_at) > dayAgo;
                }).length}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">Updated Today</span>
          </div>
        </div>
      </div>

      {/* Resources Feed */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">
            Live Resource Data
          </h3>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {filteredResources.length} {activeFilter === "All" ? "total" : activeFilter.toLowerCase()} resources
            </Badge>
            <Button 
              size="sm" 
              variant="outline"
              onClick={syncResources}
              disabled={syncing}
              className="h-7 px-2"
            >
              <RefreshCw className={`w-3 h-3 ${syncing ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>

        {loading && (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-civic-blue"></div>
          </div>
        )}
        
        {!loading && filteredResources.map((resource) => {
          const resourceData = formatResourceData(resource.resource_data);
          return (
            <Card key={resource.id} className="mb-4 border-border hover:border-civic-blue/50 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base font-semibold text-foreground mb-1">
                      {resource.title}
                    </CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Badge variant="secondary" className="text-xs">
                        {resource.category}
                      </Badge>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {resource.location}
                      </span>
                    </div>
                  </div>
                  <Badge 
                    variant="default"
                    className="text-xs bg-verified text-verified-foreground"
                  >
                    Live Data
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-3">
                  {resource.description}
                </p>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex gap-4 flex-wrap">
                    {Object.entries(resourceData).map(([key, value]) => (
                      <div key={key}>
                        <span className="text-muted-foreground">{key}: </span>
                        <span className="font-medium text-foreground">{value}</span>
                      </div>
                    ))}
                  </div>
                  <span className="text-muted-foreground">{getTimeAgo(resource.updated_at)}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
        
        {!loading && filteredResources.length === 0 && (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground mb-4">
              {resources.length === 0 
                ? "No live data available. Click refresh to sync with APIs." 
                : `No resources found for ${activeFilter}`}
            </p>
            {resources.length === 0 && (
              <Button onClick={syncResources} disabled={syncing}>
                {syncing ? 'Syncing...' : 'Sync Live Data'}
              </Button>
            )}
          </Card>
        )}
      </div>

      <BottomNavigation activeTab="resources" />
    </div>
  );
};