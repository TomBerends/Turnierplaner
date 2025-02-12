import { z } from 'zod';

export const signInSchema = z.object({
	email: z
		.string({ required_error: 'Gib deine E-Mail-Adresse ein!' })
		.trim()
		.min(1, 'Gib deine E-Mail-Adresse ein!')
		.email('Ungültige E-Mail-Adresse!'),
	password: z
		.string({ required_error: 'Gib dein Passwort ein!' })
		.min(1, 'Gib dein Passwort ein!'),
});

export const signUpSchema = z
	.object({
		email: z
			.string({ required_error: 'Gib deine E-Mail-Adresse ein!' })
			.trim()
			.min(1, 'Gib deine E-Mail-Adresse ein!')
			.email('Ungültige E-Mail-Adresse!'),
		password: z
			.string({ required_error: 'Gib ein Passwort ein!' })
			.min(1, 'Gib ein Passwort ein!')
			.min(8, 'Passwort muss aus mindestens acht Zeichen bestehen!'),
		confirm: z
			.string({ required_error: 'Gib das Passwort nochmal ein!' })
			.min(1, 'Gib das Passwort nochmal ein!'),
	})
	.refine(({ password, confirm }) => password === confirm, {
		message: 'Passwörter stimmen nicht überein!',
		path: ['confirm'],
	});
