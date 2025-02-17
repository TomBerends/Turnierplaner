'use client';
import { useState } from 'react';

import {
	Command,
	CommandEmpty,
	CommandInput,
	CommandList,
} from '@/components/ui/command';

export function TournamentCmd() {
	const [searchQuery, setSearchQuery] = useState('');

	return (
		<Command className="rounded-lg border shadow-md md:min-w-[450px]">
			<CommandInput
				placeholder="Gebe die TurnierID ein..."
				onValueChange={(value) => setSearchQuery(value)}
			/>
			<CommandList>
				{searchQuery && (
					<CommandEmpty>Keine Turniere gefunden.</CommandEmpty>
				)}
			</CommandList>
		</Command>
	);
}
