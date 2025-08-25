'use client';

import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { ReactNode } from 'react';
import { useRemoveParticipant } from '@/features/tournament/api/use-remove-participant';

export function RemoveParticipantDialog({
	children,
	tournamentID,
	participantID,
}: {
	children: ReactNode;
	tournamentID: string;
	participantID: string;
}) {
	const { mutate: removeParticipant } = useRemoveParticipant({
		tournamentID,
		participantID,
	});

	return (
		<AlertDialog>
			{children}
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Teilnehmer entfernen?</AlertDialogTitle>
					<AlertDialogDescription>
						Soll der Teilnehmer endgültig aus dem Turnier entfernt
						werden?
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Abbrechen</AlertDialogCancel>
					<AlertDialogAction onClick={() => removeParticipant()}>
						Teilnehmer entfernen
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
