'use client';

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const tabLinks = [
	{
		text: 'Überblick',
		href: '/dashboard/overview',
	},
	{
		text: 'Turniere',
		href: '/dashboard/tournaments',
	},
	{
		text: 'Anfragen',
		href: '/dashboard/requests',
	},
];

export function Nav({ className, ...props }: { className?: string }) {
	const pathname = usePathname();

	return (
		<nav
			className={cn(
				'inline-flex items-center space-x-2 bg-primary-500 p-1.5 rounded-sm shadow-lg text-primary-foreground',
				className,
			)}
			{...props}
		>
			{tabLinks.map(({ text, href }) => (
				<Link
					href={href}
					key={href}
					className={`text-md rounded-sm p-1.5 ${href === pathname ? 'bg-primary-600' : 'text-muted-foreground'}`}
				>
					{text}
				</Link>
			))}
		</nav>
	);
}
