'use client';

import {
	BadgeCheck,
	Bell,
	ChevronsUpDown,
	CreditCard,
	Home,
	LogOut,
	LucideProps,
	Sparkles,
	LayoutDashboard,
	FileText,
	PlusCircle,
} from 'lucide-react';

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
	SidebarMenuItem,
} from '@/components/ui/sidebar';
import React from 'react';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useIsMobile } from '@/hooks/use-mobile';
import Link from 'next/link';

type Icon = React.ForwardRefExoticComponent<
	Omit<LucideProps, 'ref'> & React.RefAttributes<SVGSVGElement>
>;

interface PageData {
	title: string;
	icon?: Icon | undefined;
	href: string;
}

function pageDataIntoMenuItem(data: PageData): React.ReactElement {
	return (
		<SidebarMenuItem key={data.title}>
			<SidebarMenuButton asChild>
				<Link href={data.href}>
					{data.icon && <data.icon />}
					<span>{data.title}</span>
				</Link>
			</SidebarMenuButton>
		</SidebarMenuItem>
	);
}

const pages: PageData[] = [
	{
		title: 'Home',
		icon: Home,
		href: '/',
	},
	{
		title: 'Dashboard',
		icon: LayoutDashboard,
		href: '/dashboard',
	},
	{
		title: 'Turnier erstellen',
		icon: PlusCircle,
		href: '/turnier',
	},
	{
		title: 'Impressum',
		icon: FileText,
		href: '/impressum',
	},
];

const user: {
	name: string;
	email: string;
	initials: string;
} = {
	name: 'Maxi Musterfrau',
	email: 'maxi.musterfrau@gmail.com',
	initials: 'MM',
};

export function AppSidebar() {
	const isMobile = useIsMobile();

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
										<AvatarImage
											src=""
											alt={'Profilbild für ' + user.name}
										/>
										<AvatarFallback className="rounded-lg bg-primary text-primary-foreground">
											{user.initials}
										</AvatarFallback>
									</Avatar>
									<div className="grid flex-1 text-left text-sm leading-tight">
										<span className="truncate font-semibold">
											{user.name}
										</span>
										<span className="truncate text-xs">
											{user.email}
										</span>
									</div>
									<ChevronsUpDown className="ml-auto size-4" />
								</SidebarMenuButton>
							</DropdownMenuTrigger>
							<DropdownMenuContent
								className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
								side={isMobile ? 'bottom' : 'right'}
								align="end"
								sideOffset={4}
							>
								<DropdownMenuLabel className="p-0 font-normal">
									<div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
										<Avatar className="h-8 w-8 rounded-lg">
											<AvatarImage
												src=""
												alt={
													'Profilbild für ' +
													user.name
												}
											/>
											<AvatarFallback className="rounded-lg bg-primary text-primary-foreground">
												{user.initials}
											</AvatarFallback>
										</Avatar>
										<div className="grid flex-1 text-left text-sm leading-tight">
											<span className="truncate font-semibold">
												{user.name}
											</span>
											<span className="truncate text-xs">
												{user.email}
											</span>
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
