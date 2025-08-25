import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { SignUpForm } from '@/features/auth/components/sign-up-form';
import { Separator } from '@/components/ui/separator';
import { AnimatedLink } from '@/components/commons/animated-link';
import { getSessionToken } from '@/features/auth/server/actions';
import { redirect } from 'next/navigation';

export default async function SignUpPage() {
	const session = await getSessionToken();
	if (session) {
		redirect('/');
	}

	return (
		<div className="flex h-screen- items-center justify-center">
			<Card variant="fancy">
				<CardHeader className="items-center">
					<CardTitle>Wir freuen uns dich zu sehen!</CardTitle>
					<CardDescription>
						<span>Wir kennen uns schon? Dann kannst du dich </span>
						<AnimatedLink href="/sign-in">
							hier anmelden
						</AnimatedLink>
						<span>.</span>
					</CardDescription>
					<Separator />
				</CardHeader>
				<CardContent>
					<SignUpForm />
				</CardContent>
			</Card>
		</div>
	);
}
