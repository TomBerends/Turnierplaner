import { z } from 'zod';

const today = new Date();
const minDate = new Date(
	today.getDate(),
	today.getMonth(),
	today.getFullYear(),
);

export const turnierSchema = z.object({
	maxNumberParticipants: z
		.number({ required_error: 'Gib die Teilnehmeranzahl an!' })
		.min(16, 'Gib die Teilnehmeranzahl an!')
		.int('Gib bitte eine Nummer ein!'),

	deadline: z.date({ required_error: 'Gib die Deadline ein!' }),
	// deadline > tournmaentdate mit .refine

	tournamentdate: z
		.date({ required_error: 'Gib das gewünschte Datum ein!' })
		.min(minDate, 'Gib das Datum ein!'),

	address: z
		.string({ required_error: '' })
		.trim()
		.min(1, 'Gib deine vollständige Adresse ein'),

	numberPlayingFields: z
		.number({ required_error: 'Gib die Spielfelderanzahl an!' })
		.min(1, 'Gib die Spielfelderanzahl an!')
		.int('Gib bitte eine Nummer ein!'),

	tournamentLicense: z.string().trim(),
});
