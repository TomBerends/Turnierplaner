'use client';

import { ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';
import { TournamentDTO } from '@/models/tournament';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export const columns: ColumnDef<TournamentDTO>[] = [
	{
		accessorKey: 'name',
		header: () => <div className="text-[1rem]">Turniername</div>,
		cell: ({ row }) => {
			const tournament = row.original;

			return (
				<Link
					href={`/dashboard/requests/${tournament.id}`}
					className="text-[1rem] hover:underline"
				>
					{row.getValue('name')}
				</Link>
			);
		},
	},
	{
		id: 'numberOfRequests',
		accessorFn: (tournament) => tournament.participantRequests.length,
		header: () => <div className="text-[1rem]">Anzahl an Anfragen</div>,
	},
	{
		id: 'openSpots',
		accessorFn: (tournament) =>
			tournament.maxNumberOfParticipants - tournament.participants.length,
		header: () => <div className="text-[1rem]">Freie Plätze</div>,
	},
	{
		id: 'actions',
		cell: ({ row }) => {
			const tournament = row.original;

			return (
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="ghost" className="h-8 w-8 p-0">
							<span className="sr-only">Aktionsmenü öffnen</span>
							<MoreHorizontal className="h-4 w-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuLabel>Aktionen</DropdownMenuLabel>
						<DropdownMenuItem asChild>
							<Link href={`/dashboard/requests/${tournament.id}`}>
								Ansehen
							</Link>
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() =>
								navigator.clipboard.writeText(tournament.id)
							}
						>
							Turnier-ID kopieren
						</DropdownMenuItem>
						<DropdownMenuItem>Alle annehmen</DropdownMenuItem>
						<DropdownMenuItem>Alle ablehnen</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			);
		},
	},
];
