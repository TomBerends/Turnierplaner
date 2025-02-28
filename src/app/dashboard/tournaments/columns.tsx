'use client';

import { ColumnDef } from '@tanstack/react-table';
import { TournamentDTO } from '@/models/tournament';
import Link from 'next/link';
import { ArrowUpDown, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Checkbox } from '@/components/ui/checkbox';
import {
	DeleteTournamentDialog,
	DeleteTournamentTrigger,
} from './delete-Tournament-Dialog';

export const columns: ColumnDef<TournamentDTO>[] = [
	{
		id: 'select',
		header: ({ table }) => (
			<Checkbox
				checked={
					table.getIsAllPageRowsSelected() ||
					(table.getIsSomePageRowsSelected() && 'indeterminate')
				}
				onCheckedChange={(value) =>
					table.toggleAllPageRowsSelected(!!value)
				}
				aria-label="Select all"
			/>
		),
		cell: ({ row }) => (
			<Checkbox
				checked={row.getIsSelected()}
				onCheckedChange={(value) => row.toggleSelected(!!value)}
				aria-label="Select row"
			/>
		),
		enableSorting: false,
		enableHiding: false,
	},
	{
		accessorKey: 'name',
		header: () => <div className="text-[1rem]">Turniername</div>,
		cell: ({ row }) => {
			const tournament = row.original;

			return (
				<Link
					href={`/tournament/${tournament.tournamentID}`}
					className="text-[1rem] hover:underline"
				>
					{row.getValue('name')}
				</Link>
			);
		},
	},
	{
		id: 'openSpots',
		accessorFn: (tournament) =>
			tournament.maxNumberOfParticipants - tournament.participants.length,
		header: ({ column }) => {
			return (
				<Button
					variant="ghost"
					onClick={() =>
						column.toggleSorting(column.getIsSorted() === 'asc')
					}
					className="text-[1rem]"
				>
					Freie Plätze
					<ArrowUpDown className="ml-2 h-4 w-4" />
				</Button>
			);
		},
	},
	{
		id: 'actions',
		cell: ({ row }) => {
			const tournament = row.original;

			return (
				<DeleteTournamentDialog>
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
							<DropdownMenuItem asChild>
								<Link
									href={`/tournament/${tournament.tournamentID}`}
								>
									Ansehen
								</Link>
							</DropdownMenuItem>
							<DropdownMenuItem
								onClick={() =>
									navigator.clipboard.writeText(
										tournament.tournamentID,
									)
								}
							>
								Turnier-ID kopieren
							</DropdownMenuItem>

							<DeleteTournamentTrigger
								tournamentID={tournament.tournamentID}
							>
								<DropdownMenuItem className="text-red-600">
									Turnier löschen
								</DropdownMenuItem>
							</DeleteTournamentTrigger>
						</DropdownMenuContent>
					</DropdownMenu>
				</DeleteTournamentDialog>
			);
		},
	},
];
