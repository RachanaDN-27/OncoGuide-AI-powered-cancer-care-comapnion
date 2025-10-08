
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  HeartPulse,
  Hospital,
  LayoutGrid,
  MessageSquareHeart,
  Ribbon,
  Sparkles,
  Users,
  UserCircle,
  BookOpenCheck,
  LogOut,
  LifeBuoy,
  Sun,
  Banknote,
} from "lucide-react";
import type { User } from 'firebase/auth';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { useSidebar } from "@/components/ui/sidebar";
import { Button } from "./ui/button";
import { useAuth } from "@/firebase";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";


const navItems = [
  { href: "/dashboard", icon: LayoutGrid, label: "Dashboard" },
  { href: "/profile", icon: UserCircle, label: "Your Profile" },
  { href: "/forecast", icon: Sun, label: "Daily Uplift" },
  { href: "/guidance", icon: Sparkles, label: "Personalized Guidance" },
  { href: "/tracker", icon: Activity, label: "Treatment Tracker" },
  { href: "/wellness", icon: HeartPulse, label: "Wellness Planner" },
  { href: "/financial-aid", icon: Banknote, label: "Financial Aid" },
  { href: "/hospitals", icon: Hospital, label: "Hospital Locator" },
  { href: "/community", icon: Users, label: "Community Support" },
  { href: "/resources", icon: BookOpenCheck, label: "Resources" },
  { href: "/support", icon: LifeBuoy, label: "Support Hub" },
  { href: "/chat", icon: MessageSquareHeart, label: "AI Chatbot" },
];

export function AppSidebar({ user }: { user: User | null }) {
  const pathname = usePathname();
  const { state } = useSidebar();
  const { signOut } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    if (signOut) {
      await signOut();
      router.push('/login');
    }
  };

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="h-16 justify-center p-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Ribbon className="w-8 h-8 text-primary" />
          {state === "expanded" && (
            <span className="font-headline text-xl font-bold">OncoGuide</span>
          )}
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => {
            const isActive = item.href === '/support' 
              ? pathname.startsWith(item.href) 
              : pathname === item.href;
            
            const isAgentChatActive = pathname.startsWith('/support/agent-chat');

            return (
               <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive || (item.href === '/support' && isAgentChatActive)}
                  tooltip={{ children: item.label }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarContent>
       <SidebarHeader className="mt-auto p-4 flex flex-col items-center gap-2">
         {user && state === 'expanded' && (
           <Link href="/profile" className="flex items-center gap-2 w-full p-2 rounded-md hover:bg-sidebar-accent">
             <Avatar className="w-8 h-8">
               {user.photoURL && <AvatarImage src={user.photoURL} alt={user.displayName || 'User'} />}
               <AvatarFallback className="bg-primary text-primary-foreground">{user.displayName?.charAt(0) || <UserCircle />}</AvatarFallback>
             </Avatar>
             <p className="text-sm font-medium truncate">{user.displayName}</p>
           </Link>
         )}
          {user && state !== 'expanded' && (
             <Tooltip>
                <TooltipTrigger asChild>
                    <Link href="/profile">
                        <Avatar className="w-9 h-9">
                            {user.photoURL && <AvatarImage src={user.photoURL} alt={user.displayName || 'User'} />}
                            <AvatarFallback className="bg-primary text-primary-foreground">{user.displayName?.charAt(0) || <UserCircle />}</AvatarFallback>
                        </Avatar>
                    </Link>
                </TooltipTrigger>
                <TooltipContent side="right" align="center">
                    {user.displayName}
                </TooltipContent>
            </Tooltip>
          )}
        {state === 'expanded' ? (
          <Button onClick={handleLogout} variant="ghost" className="w-full justify-start">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        ) : (
           <Tooltip>
            <TooltipTrigger asChild>
                <Button onClick={handleLogout} variant="ghost" size="icon">
                    <LogOut />
                </Button>
            </TooltipTrigger>
            <TooltipContent side="right" align="center">
              Logout
            </TooltipContent>
          </Tooltip>
        )}
      </SidebarHeader>
    </Sidebar>
  );
}
