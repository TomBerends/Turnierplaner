'use client';

import {
	ColumnDef,
	flexRender,
	getCoreRowModel,
	useReactTable,
} from '@tanstack/react-table';

import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useState } from 'react';
import { useTournamentContext } from '../tournament-context';

interface DataTableProps<TData, TValue> {
	columns: ColumnDef<TData, TValue>[];
	data: TData[];
	tournamentID: string;
}

export function DataTable<TData, TValue>({
	columns,
	data,
	tournamentID,
}: DataTableProps<TData, TValue>) {
	const tournamentContext = useTournamentContext();
	const [isOpen, setIsOpen] = useState(true);
	const table = useReactTable({
		data,
		columns,
		getCoreRowModel: getCoreRowModel(),
	});

	return (
		<div className="flex flex-col items-start">
			<Button className="" onClick={() => setIsOpen(!isOpen)}>
				{isOpen ? <ChevronRight /> : <ChevronLeft />}
			</Button>
			<div
				className={`transition-all duration-300 ${isOpen ? 'block' : 'hidden'}`}
			>
				<Table>
					<TableHeader>
						{table.getHeaderGroups().map((headerGroup) => (
							<TableRow key={headerGroup.id}>
								{headerGroup.headers.map((header) => {
									return (
										<TableHead key={header.id}>
											{header.isPlaceholder
												? null
												: flexRender(
														header.column.columnDef
															.header,
														header.getContext(),
													)}
										</TableHead>
									);
								})}
							</TableRow>
						))}
					</TableHeader>
					<TableBody>
						{table.getRowModel().rows?.length ? (
							table.getRowModel().rows.map((row) => (
								<TableRow
									key={row.id}
									data-state={
										row.getIsSelected() && 'ausgewählt'
									}
								>
									{row.getVisibleCells().map((cell) => (
										<TableCell key={cell.id}>
											{flexRender(
												cell.column.columnDef.cell,
												cell.getContext(),
											)}
										</TableCell>
									))}
								</TableRow>
							))
						) : (
							<TableRow>
								<TableCell
									colSpan={columns.length}
									className="h-24 text-center"
								>
									No results.
								</TableCell>
							</TableRow>
						)}
						{tournamentContext &&
							tournamentContext.role === 'admin' && (
								<TableRow style={{ background: 'unset' }}>
									<TableCell
										colSpan={columns.length}
										className="text-center"
									>
										<Button asChild>
											<Link
												href={`/tournament/${tournamentID}/add-participant`}
											>
												<Plus />
												Teilnehmer hinzufügen
											</Link>
										</Button>
									</TableCell>
								</TableRow>
							)}
					</TableBody>
				</Table>
			</div>
		</div>
	);
}
