'use client';

import { ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';
import { TournamentDTO } from '@/models/tournament';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';

export const columns: ColumnDef<TournamentDTO>[] = [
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
		accessorKey: 'participantRequests',
		header: () => <div className="text-[1rem]">Spieleranfragen</div>,
		cell: ({ row }) => {
			const participantNames = row.original?.participantRequests || [];

			return (
				<div className="text-[1rem] space-y-2">
					{Array.isArray(participantNames) &&
					participantNames.length > 0 ? (
						participantNames.map((name, index) => (
							<div
								key={index}
								className="flex items-center justify-between"
							>
								<span>{name}</span>
								<div className="space-x-2">
									<Button size="sm">
										<Check />
									</Button>
									<Button size="sm" variant="destructive">
										<X />
									</Button>
								</div>
							</div>
						))
					) : (
						<div className="text-gray-500">Keine Anfragen</div>
					)}
				</div>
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
