import { z } from 'zod';
import mongoose from 'mongoose';
import { ApplicationType } from '@/models/attributes/application-type';

const today = new Date();
const minDate = new Date(
	today.getFullYear(),
	today.getMonth(),
	today.getDate(),
);

export const tournamentCreationSchema = z.object({
	name: z.string().trim().min(1, 'Turniername ist erforderlich!'),
	startDate: z.coerce
		.date({ required_error: 'Gib das Startdatum ein!' })
		.min(minDate, 'Das Datum muss in der Zukunft liegen!'),
	endDate: z.coerce.date({ required_error: 'Gib das Enddatum ein!' }),
	maxNumberOfParticipants: z.coerce
		.number({ required_error: 'Gib die maximale Teilnehmeranzahl an!' })
		.int('Gib bitte eine ganze Zahl ein!')
		.min(2, 'Mindestens 2 Teilnehmer!'),
	city: z.string().trim().min(1, 'Ort ist erforderlich!'),
	postalCode: z
		.string()
		.trim()
		.min(1, 'PLZ ist erforderlich!')
		.refine((val) => val.length == 5, 'Ungültige PLZ!'),
	street: z.string().trim().min(1, 'Strasse erforderlich!'),
	applicationType: z.nativeEnum(ApplicationType, {
		required_error: 'Wähle eine Bewerbungsart!',
		message: 'Ungültige Bewerbungsart!',
	}),
});

export const tournamentRegistrationSchema = z.object({
	tournamentID: z
		.string({ required_error: 'Turnier-ID fehlt!' })
		.refine((val) => mongoose.Types.ObjectId.isValid(val)),
	name: z
		.string({ required_error: 'Gib deinen vollen Namen ein!' })
		.trim()
		.min(1, 'Gib deinen vollen Namen ein!')
		.optional(),
	lk: z.coerce
		.number()
		.int('Gib bitte eine Nummer ein!')
		.min(1, 'Gib deine Leistungsklasse ein!')
		.max(25, 'Bitte trage eine gültige Leistungsklasse ein!')
		.optional(),
});

export const addParticipantSchema = z.object({
	tournamentID: z
		.string({ required_error: 'Turnier-ID fehlt!' })
		.refine((val) => mongoose.Types.ObjectId.isValid(val)),
	name: z
		.string({ required_error: 'Gib den vollen Namen des Spielers ein!' })
		.trim()
		.min(1, 'Gib einen vollen Namen ein!')
		.optional(),
	lk: z.coerce
		.number()
		.int('Gib bitte eine Nummer ein!')
		.min(1, 'Gib die Leistungsklasse des Spielers!')
		.max(25, 'Bitte trage eine gültige Leistungsklasse ein!')
		.optional(),
});
