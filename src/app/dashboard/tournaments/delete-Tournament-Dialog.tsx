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
import tournament from '@/models/tournament';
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

export function DeleteTournamentTrigger({ children }: { children: ReactNode }) {
	const handleDelete = async () => {
		try {
			const response = await fetch(`/api/tournament/${tournament._id}`, {
				method: 'DELETE',
			});

			if (!response.ok) {
				const errorMessage = await response.text();
				console.error('Fehler beim Löschen:', errorMessage);
				//alert(`Fehler: ${errorMessage || 'Turnier konnte nicht gelöscht werden'}`);
				return;
			}

			//alert('Turnier erfolgreich gelöscht');
		} catch (error) {
			console.error('Löschfehler:', error);
			//alert('Es gab ein Problem beim Löschen des Turniers. Bitte versuche es später erneut.');
		}
	};

	return (
		<AlertDialogTrigger onClick={handleDelete} asChild>
			{children}
		</AlertDialogTrigger>
	);
}
