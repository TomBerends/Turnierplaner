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
import { useDeleteTournament } from '@/features/tournament/api/use-delete-tournament';

export function DeleteTournamentDialog({
	children,
	tournamentID,
}: {
	children: ReactNode;
	tournamentID: string;
}) {
	const { mutate: deleteTournament } = useDeleteTournament({ tournamentID });

	return (
		<AlertDialog>
			{children}
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>
						Turnier wirklich löschen?
					</AlertDialogTitle>
					<AlertDialogDescription>
						Soll das Turnier wirklich endgültig mit allen
						Teilnehmern gelöscht werden?
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Abbrechen</AlertDialogCancel>
					<AlertDialogAction onClick={() => deleteTournament()}>
						Turnier löschen
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
