'use client';

import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { InteractiveHoverButton } from '@/components/magicui/interactive-hover-button';

const signUpFormSchema = z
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

interface InputFieldData {
	label: string;
	name: 'email' | 'password' | 'confirm';
	type: string;
	placeholder: string;
}

const inputFieldData: InputFieldData[] = [
	{
		label: 'E-Mail:',
		name: 'email',
		type: 'email',
		placeholder: 'z.B.: maxi.musterfrau@gmail.com',
	},
	{
		label: 'Passwort:',
		name: 'password',
		type: 'password',
		placeholder: "NICHT 'passwort123'",
	},
	{
		label: 'Passwort bestätigen:',
		name: 'confirm',
		type: 'password',
		placeholder: "auch NICHT 'drowssap'",
	},
];

export function SignUpForm() {
	const form = useForm<z.infer<typeof signUpFormSchema>>({
		resolver: zodResolver(signUpFormSchema),
		defaultValues: {
			email: '',
			password: '',
			confirm: '',
		},
	});

	const onSubmit = ({}) => {
		console.log(signUpFormSchema);
	};

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
				{inputFieldData.map(({ label, name, type, placeholder }) => (
					<FormField
						key={name}
						name={name}
						control={form.control}
						render={({ field }) => (
							<FormItem>
								<FormLabel className="font-semibold">
									{label}
								</FormLabel>
								<FormControl>
									<Input
										type={type}
										placeholder={placeholder}
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
				))}
				<div className="w-full pt-4">
					<InteractiveHoverButton type="submit" className="w-full">
						Registrieren
					</InteractiveHoverButton>
				</div>
			</form>
		</Form>
	);
}
