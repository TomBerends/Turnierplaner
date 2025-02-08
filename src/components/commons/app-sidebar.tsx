"use client";
 
import {
    BadgeCheck,
    Bell,
    ChevronsUpDown, CreditCard,
    Home, LogOut, LucideProps,
    Settings, Sparkles, TestTubeDiagonal,
    LayoutDashboard,
    ChevronRight,
    Medal,
} from "lucide-react";
 
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem, SidebarMenuSub,
    SidebarMenuSubButton, SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import React from "react";
import {
    DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem,
    DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
 
type Icon = React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>;
 
interface SinglePageData {
    title: string;
    icon?: Icon | undefined;
    href: string;
}
 
function singlePageDataIntoMenuItem(data: SinglePageData): React.ReactElement {
    return (
<SidebarMenuItem key={data.title}>
<SidebarMenuButton asChild>
<a href={data.href}>
                    {data.icon && <data.icon />}
<span>{data.title}</span>
</a>
</SidebarMenuButton>
</SidebarMenuItem>
    );
}
 
function singlePageDataIntoMenuSubItem(data: SinglePageData): React.ReactElement {
    return (
<SidebarMenuSubItem key={data.title}>
<SidebarMenuSubButton asChild>
<a href={data.href}>
                    {data.icon && <data.icon />}
<span>{data.title}</span>
</a>
</SidebarMenuSubButton>
</SidebarMenuSubItem>
    );
}
 
interface PageGroupData {
    title: string;
    icon?: Icon | undefined;
    href?: string | undefined;
    pages: SinglePageData[];
}
 
function pageGroupDataIntoMenuitem(data: PageGroupData): React.ReactElement {
    return (
<Collapsible className="group/collapsible" key={data.title}>
<SidebarMenuItem key={data.title}>
<CollapsibleTrigger asChild>
<SidebarMenuSubButton asChild>
<div>
                            {data.icon && <data.icon />}
<span>{data.title}</span>
<ChevronRight
                                className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
</div>
</SidebarMenuSubButton>
</CollapsibleTrigger>
<CollapsibleContent>
<SidebarMenuSub>
                        {data.pages.map(singlePageDataIntoMenuSubItem)}
</SidebarMenuSub>
</CollapsibleContent>
</SidebarMenuItem>
</Collapsible>
    )
}
 
type PageData = SinglePageData | PageGroupData;
 
function isPageGroupData(data: PageData): data is PageGroupData {
    return (data as PageGroupData).pages !== undefined;
}
 
function pageDataIntoMenuItem(data: PageData): React.ReactElement {
    return isPageGroupData(data) ? pageGroupDataIntoMenuitem(data) : singlePageDataIntoMenuItem(data);
}
 
const pages: PageData[] = [
    {
        title: "Home",
        icon: Home,
        href: "/",
    },
    {
        title: "Dashboard",
        icon: LayoutDashboard,
        href: "/dashboard",
    },
    {
        title: "Settings",
        icon: Settings,
        href: "/settings",
    },
    {
        title: "Turnier",
        icon: Medal,
        href: "/tournament",
        pages: [
            {
                title: "Erstellen",
                href: "/tournament/create"
            },
            {
                title: "Öffnen",
                href: "/tournament/open"
            },
        ],
    },
    {
        title: "Test",
        icon: TestTubeDiagonal,
        href: "/test",
    },
];
 
const user: {
    name: string,
    email: string,
    initials: string,
} = {
    name: "Maxi Musterfrau",
    email: "maxi.musterfrau@gmail.com",
    initials: "MM",
};
 
export function AppSidebar() {
    return (
<Sidebar collapsible="icon">
<SidebarHeader />
<SidebarContent>
<SidebarGroup>
<SidebarGroupLabel>Application</SidebarGroupLabel>
<SidebarGroupContent>
<SidebarMenu>
                            {pages.map(pageDataIntoMenuItem)}
</SidebarMenu>
</SidebarGroupContent>
</SidebarGroup>
</SidebarContent>
<SidebarFooter>
<SidebarMenu>
<SidebarMenuItem>
<DropdownMenu>
<DropdownMenuTrigger asChild>
<SidebarMenuButton
                                    size="lg"
                                    className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
>
<Avatar className="h-8 w-8 rounded-lg">
<AvatarImage src="" alt={"Profilbild für " + user.name} />
<AvatarFallback
                                            className="rounded-lg bg-emerald-400 text-primary-foreground">
                                            {user.initials}
</AvatarFallback>
</Avatar>
<div className="grid flex-1 text-left text-sm leading-tight">
<span className="truncate font-semibold">{user.name}</span>
<span className="truncate text-xs">{user.email}</span>
</div>
<ChevronsUpDown className="ml-auto size-4" />
</SidebarMenuButton>
</DropdownMenuTrigger>
<DropdownMenuContent
                                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                                // side={isMobile ? "bottom" : "right"}
                                align="end"
                                sideOffset={4}
>
<DropdownMenuLabel className="p-0 font-normal">
<div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
<Avatar className="h-8 w-8 rounded-lg">
<AvatarImage src="" alt={"Profilbild für " + user.name} />
<AvatarFallback
                                                className="rounded-lg bg-emerald-400 text-primary-foreground">
                                                {user.initials}
</AvatarFallback>
</Avatar>
<div className="grid flex-1 text-left text-sm leading-tight">
<span className="truncate font-semibold">{user.name}</span>
<span className="truncate text-xs">{user.email}</span>
</div>
</div>
</DropdownMenuLabel>
<DropdownMenuSeparator />
<DropdownMenuGroup>
<DropdownMenuItem>
<Sparkles />
                                        Upgrade to Pro
</DropdownMenuItem>
</DropdownMenuGroup>
<DropdownMenuSeparator />
<DropdownMenuGroup>
<DropdownMenuItem>
<BadgeCheck />
                                        Account
</DropdownMenuItem>
<DropdownMenuItem>
<CreditCard />
                                        Billing
</DropdownMenuItem>
<DropdownMenuItem>
<Bell />
                                        Notifications
</DropdownMenuItem>
</DropdownMenuGroup>
<DropdownMenuSeparator />
<DropdownMenuItem>
<LogOut />
                                    Log out
</DropdownMenuItem>
</DropdownMenuContent>
</DropdownMenu>
</SidebarMenuItem>
</SidebarMenu>
</SidebarFooter>
</Sidebar>
    );
}