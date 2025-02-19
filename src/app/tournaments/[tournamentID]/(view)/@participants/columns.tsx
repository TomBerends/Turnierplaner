'use client';

import { ParticipantDTO } from '@/models/participant';
import { ColumnDef } from '@tanstack/react-table';

export const columns: ColumnDef<ParticipantDTO>[] = [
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
];
