import { Bell, Search, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ProfileDrawer } from "@/components/ProfileDrawer";
import profileAvatar from "@/assets/profile-avatar.jpg";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
}

export const Header = ({ title, showBack, onBack }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          {showBack ? (
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
          ) : (
            <ProfileDrawer>
              <Button variant="ghost" size="icon" className="p-0">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={profileAvatar} alt="Profile" />
                  <AvatarFallback className="bg-civic-blue text-civic-blue-foreground text-xs">
                    CV
                  </AvatarFallback>
                </Avatar>
              </Button>
            </ProfileDrawer>
          )}
          <div>
            <h1 className="text-xl font-bold text-civic-blue">
              {title || "Citizen's Voice"}
            </h1>
            <p className="text-xs text-muted-foreground">Guyana</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-action-orange">
              3
            </Badge>
          </Button>
        </div>
      </div>
    </header>
  );
};