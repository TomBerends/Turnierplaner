'use client';

import {
	ColumnDef,
	ColumnFiltersState,
	flexRender,
	getCoreRowModel,
	getFilteredRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	SortingState,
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
import { ChevronDown, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useState } from 'react';
import { useTournamentContext } from '../tournament-context';
import { Input } from '@/components/ui/input';
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useGetTournamentStatus } from '@/features/tournament/api/get-tournament-status';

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
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [rowSelection, setRowSelection] = useState({});
	const [isOpen, setIsOpen] = useState(true);
	const table = useReactTable({
		data,
		columns,
		getCoreRowModel: getCoreRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		onSortingChange: setSorting,
		getSortedRowModel: getSortedRowModel(),
		onColumnFiltersChange: setColumnFilters,
		getFilteredRowModel: getFilteredRowModel(),
		onRowSelectionChange: setRowSelection,
		state: {
			sorting,
			columnFilters,
			rowSelection,
		},
	});
	const { data: status } = useGetTournamentStatus({
		param: { tournamentID },
	});

	return (
		<>
			<div className="flex flex-col items-start">
				<Button className="" onClick={() => setIsOpen(!isOpen)}>
					{isOpen ? <ChevronRight /> : <ChevronLeft />}
				</Button>
				<div
					className={`transition-all duration-300 ${isOpen ? 'block' : 'hidden'}`}
				>
					<div className="flex items-center py-4">
						<Input
							placeholder="Suche nach Teilnehmern oder LKs..."
							value={
								(table
									.getColumn('name')
									?.getFilterValue() as string) ?? ''
							}
							onChange={(event) =>
								table
									.getColumn('name')
									?.setFilterValue(event.target.value)
							}
							className="max-w-sm"
						/>
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button variant="outline" className="ml-auto">
									Sortieren nach... <ChevronDown />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent align="end">
								{table
									.getAllColumns()
									.filter((column) => column.getCanHide())
									.map((column) => {
										return (
											<DropdownMenuCheckboxItem
												key={column.id}
												className="capitalize"
												onClick={() =>
													column.toggleSorting(
														column.getIsSorted() ===
															'asc',
													)
												}
											>
												{column.id}
											</DropdownMenuCheckboxItem>
										);
									})}
							</DropdownMenuContent>
						</DropdownMenu>
					</div>
					<div className="rouded-md border ">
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
																header.column
																	.columnDef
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
												row.getIsSelected() &&
												'ausgewählt'
											}
										>
											{row
												.getVisibleCells()
												.map((cell) => (
													<TableCell key={cell.id}>
														{flexRender(
															cell.column
																.columnDef.cell,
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
								{status &&
									!status.isLocked &&
									tournamentContext &&
									tournamentContext.role === 'admin' && (
										<TableRow
											style={{ background: 'unset' }}
										>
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
			</div>
		</>
	);
}
