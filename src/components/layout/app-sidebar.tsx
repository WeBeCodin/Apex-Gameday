"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrainCircuit, Home, Newspaper, Settings } from "lucide-react";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const menuItems = [
  { href: "/", label: "Gameday Hub", icon: Home },
  { href: "/lineup-optimizer", label: "AI Lineup Optimizer", icon: BrainCircuit },
  { href: "/game-recaps", label: "AI Game Recaps", icon: Newspaper },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarContent>
        <SidebarHeader className="p-2 justify-center group-data-[collapsible=icon]:p-2 group-data-[collapsible=icon]:py-2.5">
          <Link href="/" className="font-headline text-2xl text-primary group-data-[collapsible=icon]:hidden">
            APEX
          </Link>
          <svg
            className="hidden h-8 w-8 text-primary group-data-[collapsible=icon]:block"
            viewBox="0 0 512 512"
            fill="currentColor"
          >
            <path d="M256 512c141.4 0 256-114.6 256-256S397.4 0 256 0S0 114.6 0 256S114.6 512 256 512zM153.3 202.9c-5.8-13.4-23.4-13.4-29.2 0L54.6 384c-5.8 13.4 4.1 29.1 18.9 29.1H299.4c14.8 0 24.7-15.7 18.9-29.1l-69.5-181.1zM342.6 128H457.4c14.8 0 24.7 15.7 18.9 29.1l-69.5 181.1c-5.8 13.4-23.4-13.4-29.2 0L212.6 157.1c-5.8-13.4 4.1-29.1 18.9-29.1h111.1z" />
          </svg>
        </SidebarHeader>
        <SidebarMenu className="p-2">
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label, side: "right", align: "center" }}
                  asChild
                  className={cn(pathname === item.href && "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground")}
                >
                  <Link href={item.href} onClick={() => setOpenMobile(false)}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={{ children: "Settings", side: "right", align: "center" }}
            >
              <Settings />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
