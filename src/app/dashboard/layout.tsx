'use client';

import { usePathname } from 'next/navigation';
import { SidebarProvider, Sidebar, SidebarInset, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter } from "@/components/ui/sidebar";
import { Header } from "@/components/dashboard/header";
import { Home, Stethoscope, Droplets, Siren, Pill, Bot } from "lucide-react";
import Link from "next/link";
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/theme-toggle';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const menuItems = [
    { href: "/dashboard", icon: <Home />, label: "Home", tooltip: "Home" },
    { href: "/doctors", icon: <Stethoscope />, label: "Doctors", tooltip: "Doctor Finder" },
    { href: "/blood-donors", icon: <Droplets />, label: "Donors", tooltip: "Blood Donor Finder" },
    { href: "#", icon: <Siren />, label: "Emergency", tooltip: "Emergency" },
    { href: "#", icon: <Pill />, label: "Pharmacy", tooltip: "Pharmacy" },
    { href: "/ai-symptom-checker", icon: <Bot />, label: "AI Checker", tooltip: "AI Symptom Checker" },
  ];

  return (
    <SidebarProvider>
      <Sidebar side="left" collapsible="icon" className="w-[220px]">
        <SidebarMenu className="flex-grow">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || (item.href === '/dashboard' && pathname === '/');
            return (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton 
                  asChild 
                  tooltip={item.tooltip} 
                  isActive={isActive}
                  className={cn(
                    "relative justify-start data-[active=true]:bg-accent data-[active=true]:text-accent-foreground font-semibold",
                    "hover:bg-accent/50"
                  )}
                >
                  <Link href={item.href}>
                    {isActive && <div className="absolute left-0 w-1.5 h-6 bg-primary rounded-r-full"></div>}
                    <span className="pl-2">{item.icon}</span>
                    <span className="ml-2">{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
        <SidebarFooter>
          <ThemeToggle />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <main className="p-4 sm:p-6 md:p-8">
            <Header />
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
