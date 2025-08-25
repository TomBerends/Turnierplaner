import {
	Modal,
	ModalDescription,
	ModalHeader,
	ModalTitle,
} from '@/components/commons/modal';
import { TournamentForm } from '@/features/tournament/components/tournament-form';

export default function CreateTournamentModal() {
	return (
		<Modal>
			<ModalHeader>
				<ModalTitle>Turnier erstellen</ModalTitle>
				<ModalDescription>
					Fülle das Formular aus, um dein Turnier zu erstellen.
				</ModalDescription>
			</ModalHeader>
			<TournamentForm />
		</Modal>
	);
}
