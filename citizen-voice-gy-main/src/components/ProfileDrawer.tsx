import { User, FileText, BarChart3, Settings } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import profileAvatar from "@/assets/profile-avatar.jpg";

const menuItems = [
  { icon: FileText, label: "My Reports", id: "reports" },
  { icon: BarChart3, label: "Surveys", id: "surveys" },
];

interface ProfileDrawerProps {
  children: React.ReactNode;
}

export const ProfileDrawer = ({ children }: ProfileDrawerProps) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        {children}
      </SheetTrigger>
      <SheetContent side="left" className="w-80 p-0">
        <SheetHeader className="p-6 pb-4">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src={profileAvatar} alt="Profile" />
              <AvatarFallback className="bg-civic-blue text-civic-blue-foreground text-lg font-semibold">
                CV
              </AvatarFallback>
            </Avatar>
            <div>
              <SheetTitle className="text-lg font-semibold text-foreground">
                John Citizen
              </SheetTitle>
              <p className="text-sm text-muted-foreground">
                Georgetown, Region 4
              </p>
            </div>
          </div>
        </SheetHeader>
        
        <div className="px-6">
          <Separator />
        </div>

        <div className="flex-1 py-4">
          <nav className="space-y-2 px-6">
            {menuItems.map(({ icon: Icon, label, id }) => (
              <Button
                key={id}
                variant="ghost"
                className="w-full justify-start gap-3 h-12 text-left font-normal hover:bg-muted"
              >
                <Icon className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">{label}</span>
              </Button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 pt-4">
          <Separator className="mb-4" />
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 h-12 text-left font-normal hover:bg-muted"
          >
            <Settings className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground">Settings</span>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};