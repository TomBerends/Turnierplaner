import { z } from 'zod';

const today = new Date();
const minDate = new Date(
	today.getFullYear(),
	today.getMonth(),
	today.getDate(),
);

export const turnierSchema = z.object({
	name: z.string().trim().min(1, 'Turniername ist erforderlich!'),

	admins: z
		.array(z.string().trim())
		.min(1, 'Mindestens ein Admin ist erforderlich!'),

	startDate: z
		.date({ required_error: 'Gib das Startdatum ein!' })
		.min(minDate, 'Das Datum muss in der Zukunft liegen!'),

	endDate: z.date({ required_error: 'Gib das Enddatum ein!' }),
	// .refine

	maxNumberOfParticipants: z
		.number({ required_error: 'Gib die maximale Teilnehmeranzahl an!' })
		.min(2, 'Mindestens 2 Teilnehmer!')
		.int('Gib bitte eine ganze Zahl ein!'),

	requirePlayerLicense: z.boolean().default(false),

	applicationType: z.enum(['adminOnly', 'linkRequest', 'link'], {
		required_error: 'Wähle eine Bewerbungsart!',
	}),
});
