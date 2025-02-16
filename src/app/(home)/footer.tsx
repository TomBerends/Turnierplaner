import { Separator } from '@/components/ui/separator';
import { Button } from '../../components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function Footer({
	id,
	className,
}: {
	id?: string | undefined;
	className?: string | undefined;
}) {
	return (
		<div
			id={id}
			className={cn('relative p-4', className)}
			style={{ overflow: 'visible' }}
		>
			<Separator className="my-5 border-gray-500 dark:border-gray-500 pointer-events-none" />

			<div className="flex justify-center items-center space-x-4 text-sm z-50 relative">
				<Button className="z-50" asChild>
					<Link href="/impressum">Impressum</Link>
				</Button>

				<div className="h-9 w-[2px] bg-gray-300"></div>

				<Button className="z-50" asChild>
					<Link href="/kontakt">Kontakt</Link>
				</Button>

				<div className="h-9 w-[2px] bg-gray-300"></div>

				<Button className="z-50" asChild>
					<Link href="/das sind wir!">Das sind wir!</Link>
				</Button>
			</div>
		</div>
	);
}
