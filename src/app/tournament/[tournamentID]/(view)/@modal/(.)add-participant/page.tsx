import {
	ModalSheet,
	ModalSheetHeader,
	ModalSheetTitle,
} from '@/components/commons/modal-sheet';
import { AddParticipantForm } from '@/features/tournament/components/add-participant-form';

export default async function AddParticipantSheet({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;

	return (
		<ModalSheet className="w-[700px] mx-auto">
			<ModalSheetHeader>
				<ModalSheetTitle>Zum Turnier anmelden</ModalSheetTitle>
			</ModalSheetHeader>
			<AddParticipantForm tournamentID={tournamentID} />
		</ModalSheet>
	);
}
