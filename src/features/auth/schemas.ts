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

export const signUpSchema = z.object({
	email: z
		.string({ required_error: 'Gib deine E-Mail-Adresse ein!' })
		.trim()
		.min(1, 'Gib deine E-Mail-Adresse ein!')
		.email('Ungültige E-Mail-Adresse!'),
	username: z
		.string({ required_error: 'Gib einen Benutzernamen ein!' })
		.trim()
		.min(1, 'Gib einen Benutzernamen ein!')
		.regex(
			/^[\w-]+$/,
			'Benutzername muss auch Buchstaben, Zahlen, Unterstrichen oder Bindestrichen bestehen!',
		),
	password: z
		.string({ required_error: 'Gib ein Passwort ein!' })
		.min(1, 'Gib ein Passwort ein!')
		.min(8, 'Passwort muss aus mindestens acht Zeichen bestehen!'),
});
