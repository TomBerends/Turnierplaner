'use client';

import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { InteractiveHoverButton } from '@/components/magicui/interactive-hover-button';
import { signUpSchema as signUpSchemaBase } from '@/features/auth/schemas';
import { useSignUp } from '@/features/auth/api/use-sign-up';
import { useEffect } from 'react';

function generateUsername(email: string): string {
	const match = email.match(/^([^@]+)/);
	if (!match) {
		return 'kräfitger_tiger';
	}

	const localPart = match[1];
	return localPart
		.replace(/[._-]+/g, localPart.includes('-') ? '-' : '_')
		.replace(/[^\w-]/g, '');
}

const signUpSchema = signUpSchemaBase
	.extend({
		username: z.string().trim().optional(),
		confirm: z
			.string({ required_error: 'Gib das Passwort nochmal ein!' })
			.min(1, 'Gib das Passwort nochmal ein!'),
	})
	.transform(({ email, username, ...fields }) => {
		return {
			email,
			username: username || generateUsername(email),
			...fields,
		};
	})
	.refine(({ password, confirm }) => password === confirm, {
		message: 'Passwörter stimmen nicht überein!',
		path: ['confirm'],
	});

export function SignUpForm() {
	const { mutate } = useSignUp();

	const { ...form } = useForm<z.infer<typeof signUpSchema>>({
		resolver: zodResolver(signUpSchema),
		defaultValues: {
			email: '',
			username: '',
			password: '',
			confirm: '',
		},
	});

	const email = useWatch({ control: form.control, name: 'email' });
	const username = useWatch({ control: form.control, name: 'username' });

	useEffect(() => {
		const usernameFieldState = form.getFieldState('username');
		if (
			!(usernameFieldState.isTouched && !username) &&
			!usernameFieldState.isDirty
		) {
			if (!email) {
				form.setValue('username', '');
			} else {
				form.setValue('username', generateUsername(email));
			}
		}
	});

	const onSubmit = (values: z.infer<typeof signUpSchema>) => {
		mutate({ json: values });
	};

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
				<FormField
					name="email"
					control={form.control}
					render={({ field }) => (
						<FormItem>
							<FormLabel className="font-semibold">
								E-Mail:
							</FormLabel>
							<FormControl>
								<Input
									type="email"
									placeholder="z.B.: maxi.musterfrau@gmail.com"
									aria-required={true}
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					name="username"
					control={form.control}
					render={({ field }) => (
						<FormItem>
							<FormLabel className="font-semibold">
								Benutzername:
							</FormLabel>
							<FormControl>
								<Input
									type="text"
									placeholder="z.B.: maxi_musterfrau"
									aria-required={false}
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					name="password"
					control={form.control}
					render={({ field }) => (
						<FormItem>
							<FormLabel className="font-semibold">
								Passwort:
							</FormLabel>
							<FormControl>
								<Input
									type="password"
									placeholder="NICHT 'passwort123'"
									aria-required={true}
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					name="confirm"
					control={form.control}
					render={({ field }) => (
						<FormItem>
							<FormLabel className="font-semibold">
								Passwort bestätigen:
							</FormLabel>
							<FormControl>
								<Input
									type="password"
									placeholder="auch NICHT 'drowssap'"
									aria-required={true}
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<div className="w-full pt-4">
					<InteractiveHoverButton type="submit" className="w-full">
						Registrieren
					</InteractiveHoverButton>
				</div>
				<div></div>
			</form>
		</Form>
	);
}
