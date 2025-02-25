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
	AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { ReactNode } from 'react';

export function DeleteTournamentDialog({ children }: { children: ReactNode }) {
	return (
		<AlertDialog>
			{children}
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>
						Turnier wirklich löschen?
					</AlertDialogTitle>
					<AlertDialogDescription>
						Soll das Turnier wirklich entgültig mit allen
						Teilnehmern gelöscht werden?
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Abbrechen</AlertDialogCancel>
					<AlertDialogAction>Turnier löschen</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}

export function DeleteTournamentTrigger({
	children,
	tournamentID,
}: {
	children: ReactNode;
	tournamentID: string;
}) {
	const handleDelete = async () => {
		try {
			const response = await fetch(`/api/tournament/${tournamentID}`, {
				method: 'DELETE',
			});

			if (!response.ok) {
				const errorMessage = await response.text();
				console.error('Fehler beim Löschen:', errorMessage);
				return;
			}
		} catch (error) {
			console.error('Löschfehler:', error);
		}
	};

	return (
		<AlertDialogTrigger onClick={handleDelete} asChild>
			{children}
		</AlertDialogTrigger>
	);
}
