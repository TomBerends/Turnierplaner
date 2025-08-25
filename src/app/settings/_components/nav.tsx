'use client';

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const tabLinks = [
	{
		text: 'Profil',
		href: '/settings/profile',
	},
	{
		text: 'Account',
		href: '/settings/account',
	},
	{
		text: 'Darstellung',
		href: '/settings/appearance',
	},
	{
		text: 'Benachrichtigungen',
		href: '/settings/notifications',
	},
];

export function Nav({ className, ...props }: { className?: string }) {
	const pathname = usePathname();

	return (
		<nav
			className={cn(
				'inline-flex flex-col w-full h-full space-y-2 p-1.5 rounded-sm',
				className,
			)}
			{...props}
		>
			{tabLinks.map(({ text, href }) => (
				<Link
					href={href}
					key={href}
					className={`text-md rounded-sm p-1.5 ${href === pathname ? 'bg-primary-600 text-primary-foreground' : ''}`}
				>
					{text}
				</Link>
			))}
		</nav>
	);
}
