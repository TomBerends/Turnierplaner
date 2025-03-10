'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function RegisteredPlayers() {
	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle className="text-sm font-medium">
					Anzahl registrierter Spieler
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="text-2xl font-bold">187</div>
				<p className="text-xs text-muted-foreground">
					soll da was stehen?
				</p>
			</CardContent>
		</Card>
	);
}

export function NumberOfTournaments() {
	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle className="text-sm font-medium">
					Anzahl Turniere
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="text-2xl font-bold">187</div>
				<p className="text-xs text-muted-foreground">
					soll da was stehen?
				</p>
			</CardContent>
		</Card>
	);
}

export function AddedPlayers() {
	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle className="text-sm font-medium">
					Anzahl hinzugefügter Spieler
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="text-2xl font-bold">187</div>
				<p className="text-xs text-muted-foreground">
					soll da was stehen?
				</p>
			</CardContent>
		</Card>
	);
}
