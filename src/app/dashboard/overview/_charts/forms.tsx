'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetStats } from '@/features/stats/api/use-get-stats';

export function NoLkPlayers() {
	const { data } = useGetStats();
	if (!data) {
		return <p></p>;
	}
	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle className="text-sm font-medium">
					Anzahl Spieler ohne LK
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="text-2xl font-bold">
					{data.lkDistribution.none}
				</div>
			</CardContent>
		</Card>
	);
}

export function NumberOfTournaments() {
	const { data } = useGetStats();
	if (!data) {
		return <p></p>;
	}
	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle className="text-sm font-medium">
					Anzahl Turniere
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="text-2xl font-bold">
					{data.numberOfTournaments}
				</div>
			</CardContent>
		</Card>
	);
}

export function AddedPlayers() {
	const { data } = useGetStats();
	if (!data) {
		return <p>Lädt</p>;
	}
	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle className="text-sm font-medium">
					Anzahl hinzugefügter Spieler insgesamt
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="text-2xl font-bold">
					{data.lkDistribution.none +
						data.lkDistribution['1-5'] +
						data.lkDistribution['6-15'] +
						data.lkDistribution['16-25']}
				</div>
			</CardContent>
		</Card>
	);
}
