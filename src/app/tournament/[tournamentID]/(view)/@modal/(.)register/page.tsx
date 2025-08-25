import {
	Modal,
	ModalDescription,
	ModalHeader,
	ModalTitle,
} from '@/components/commons/modal';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { TournamentRegistrationForm } from '@/features/tournament/components/tournament-registration-form';

export default async function Page({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;

	return (
		<Modal className="mx-auto mt-10">
			<ModalHeader>
				<ModalTitle>Zum Turnier anmelden</ModalTitle>
				<ModalDescription>
					<span className="text-black">
						Melde Dich auf unserer Website an.
					</span>
					<div className="flex gap-4 mt-4">
						<Button asChild className="w-1/2">
							<Link href="/sign-in">Login</Link>
						</Button>
						<Button asChild className="w-1/2">
							<Link href="/sign-up">Registrieren</Link>
						</Button>
					</div>
					<Separator className="my-4" />
				</ModalDescription>
			</ModalHeader>
			<TournamentRegistrationForm tournamentID={tournamentID} />
		</Modal>
	);
}
