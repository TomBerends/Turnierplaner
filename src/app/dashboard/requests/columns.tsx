'use client';

import { ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';
import { TournamentDTO } from '@/models/tournament';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';

export const columns: ColumnDef<TournamentDTO>[] = [
	{
		accessorKey: 'name',
		header: () => <div className="text-[1rem]">Turnier</div>,
		cell: ({ row }) => {
			return (
				<Link
					href={`/tournaments/${row.original._id}`}
					className="text-[1rem] hover:underline"
				>
					{row.getValue('name')}
				</Link>
			);
		},
	},
	{
		id: 'openSpots',
		accessorFn: (originalRow) =>
			originalRow.maxNumberOfParticipants -
			originalRow.participants.length,
		header: () => <div className="text-[1rem]">Freie Plätze</div>,
	},
	{
		id: 'action',
		header: () => <div className="text-[1rem]">Aktion</div>,
		cell: ({}) => {
			return (
				<>
					<Button>
						<Check />
					</Button>
					<Button variant="destructive">
						<X />
					</Button>
				</>
			);
		},
	},
];
