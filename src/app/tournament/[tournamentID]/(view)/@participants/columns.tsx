'use client';

import { ParticipantDTO } from '@/models/participant';
import { ColumnDef } from '@tanstack/react-table';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import { AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { RemoveParticipantDialog } from '@/app/tournament/[tournamentID]/(view)/@participants/remove-participant-dialog';

export const columns = ({
	tournamentID,
}: {
	tournamentID: string;
}): ColumnDef<ParticipantDTO>[] => [
	{
		id: 'name',
		accessorFn: ({ user, data }) => {
			if (user) {
				return user.username;
			} else if (data) {
				return data.name;
			}
			return undefined;
		},
		header: () => <div className="text-[1rem]">Benutzername</div>,
	},
	{
		id: 'lk',
		accessorFn: ({ user, data }) => {
			if (user) {
				return user.lk;
			} else if (data) {
				return data.lk;
			}
			return undefined;
		},
		header: () => <div className="text-[1rem]">Leistungsklasse</div>,
	},
	{
		id: 'actions',
		cell: ({ row }) => {
			const participant = row.original;

			return (
				<RemoveParticipantDialog
					tournamentID={tournamentID}
					participantID={participant.id}
				>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button variant="ghost" className="h-8 w-8 p-0">
								<span className="sr-only">
									Aktionsmenü öffnen
								</span>
								<MoreHorizontal className="h-4 w-4" />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end">
							<DropdownMenuLabel>Aktionen</DropdownMenuLabel>
							<AlertDialogTrigger asChild>
								<DropdownMenuItem className="text-red-600">
									Teilnehmer entfernen
								</DropdownMenuItem>
							</AlertDialogTrigger>
						</DropdownMenuContent>
					</DropdownMenu>
				</RemoveParticipantDialog>
			);
		},
	},
];
