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
import { signUpSchema as signUpSchemaBase } from '@/features/auth/schemas';
import { useSignUp } from '@/features/auth/api/use-sign-up';

const signUpSchema = signUpSchemaBase
	.extend({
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
	const { mutate } = useSignUp();

	const form = useForm<z.infer<typeof signUpSchema>>({
		resolver: zodResolver(signUpSchema),
		defaultValues: {
			email: '',
			password: '',
			confirm: '',
		},
	});

	const onSubmit = (values: z.infer<typeof signUpSchema>) => {
		mutate({ json: values });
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
