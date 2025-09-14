import { Bell, HeartPulse, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function Header() {
  return (
    <header className="col-span-full flex flex-wrap justify-between items-center gap-4">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="md:hidden" />
        <div className="bg-primary/20 p-2 rounded-lg hidden sm:block">
          <HeartPulse className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          MediConnect+
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon">
          <Bell className="h-6 w-6" />
          <span className="sr-only">Notifications</span>
        </Button>
        <Button variant="ghost" size="icon">
          <UserCircle className="h-6 w-6" />
          <span className="sr-only">Profile</span>
        </Button>
      </div>
    </header>
  );
}
