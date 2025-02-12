import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function LoginBanner({
	id,
	className,
}: {
	id?: string | undefined;
	className?: string | undefined;
}) {
	return (
		<div
			id={id}
			className={cn(
				'w-full px-9 h-12 items-center flex justify-end space-x-3 bg-primary-600',
				className,
			)}
		>
			<Button asChild>
				<Link href="/sign-up">Registrieren</Link>
			</Button>
			<Button asChild>
				<Link href="/sign-in">Login</Link>
			</Button>
		</div>
	);
}
