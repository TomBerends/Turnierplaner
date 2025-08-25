import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { SignInForm } from '@/features/auth/components/sign-in-form';
import { Separator } from '@/components/ui/separator';
import { AnimatedLink } from '@/components/commons/animated-link';
import { getSessionToken } from '@/features/auth/server/actions';
import { redirect } from 'next/navigation';

export default async function SignInPage() {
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
						<span>Wir kennen uns noch nicht? Dann </span>
						<AnimatedLink href="/sign-up">registriere</AnimatedLink>
						<span> dich doch direkt jetzt.</span>
					</CardDescription>
					<Separator />
				</CardHeader>
				<CardContent>
					<SignInForm />
				</CardContent>
			</Card>
		</div>
	);
}
