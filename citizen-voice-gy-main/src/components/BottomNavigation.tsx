import { Home, FileText, Map, BarChart3 } from "lucide-react";
import { useState } from "react";

const navItems = [
  { icon: Home, label: "Home", id: "home" },
  { icon: FileText, label: "Report", id: "report" },
  { icon: Map, label: "Districts", id: "districts" },
  { icon: BarChart3, label: "Resources", id: "resources" },  
];

interface BottomNavigationProps {
  onNavigate?: (tabId: string) => void;
  activeTab?: string;
}

export const BottomNavigation = ({ onNavigate, activeTab: externalActiveTab }: BottomNavigationProps) => {
  const [internalActiveTab, setInternalActiveTab] = useState("home");
  
  const activeTab = externalActiveTab || internalActiveTab;
  
  const handleTabClick = (id: string) => {
    setInternalActiveTab(id);
    onNavigate?.(id);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="flex items-center justify-around py-2 px-4 max-w-md mx-auto">
        {navItems.map(({ icon: Icon, label, id }) => (
          <button
            key={id}
            onClick={() => handleTabClick(id)}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all duration-200 ${
              activeTab === id
                ? "text-civic-blue bg-civic-blue-light"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};