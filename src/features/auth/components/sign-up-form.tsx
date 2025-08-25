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
import { useRegister } from '@/features/auth/api/use-register';
import { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';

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
		acceptToS: z.boolean({
			required_error: 'Du musst die Nutzungsbedingungen annehmen!',
		}),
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
	})
	.refine(({ acceptToS }) => acceptToS, {
		message: 'Du musst die Nutzungsbedingungen annehmen!',
		path: ['acceptToS'],
	});

export function SignUpForm() {
	const { mutate: register } = useRegister();
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirm, setShowConfirm] = useState(false);

	const { ...form } = useForm<z.infer<typeof signUpSchema>>({
		resolver: zodResolver(signUpSchema),
		defaultValues: {
			email: '',
			username: '',
			password: '',
			confirm: '',
			acceptToS: false,
		},
	});

	const email = useWatch({ control: form.control, name: 'email' });

	useEffect(() => {
		if (!form.getFieldState('username').isDirty) {
			if (!email) {
				form.setValue('username', '');
			} else {
				form.setValue('username', generateUsername(email));
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [email]);

	const onSubmit = (values: z.infer<typeof signUpSchema>) => {
		register({ json: values });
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
								<div className="relative">
									<Input
										type={
											showPassword ? 'text' : 'password'
										}
										placeholder="NICHT 'passwort123'"
										{...field}
									/>
									<button
										type="button"
										onClick={() =>
											setShowPassword(!showPassword)
										}
										className="absolute inset-y-0 right-3 flex items-center"
									>
										{showPassword ? (
											<EyeOff size={20} />
										) : (
											<Eye size={20} />
										)}
									</button>
								</div>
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
								<div className="relative">
									<Input
										type={showConfirm ? 'text' : 'password'}
										placeholder="auch NICHT 'drowssap'"
										{...field}
									/>
									<button
										type="button"
										onClick={() =>
											setShowConfirm(!showConfirm)
										}
										className="absolute inset-y-0 right-3 flex items-center"
									>
										{showConfirm ? (
											<EyeOff size={20} />
										) : (
											<Eye size={20} />
										)}
									</button>
								</div>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					name="acceptToS"
					control={form.control}
					render={({ field }) => (
						<FormItem className="flex flex-row items-start space-x-3 space-y-0 mx-2">
							<FormControl>
								<Checkbox
									className="mt-1 mr-1"
									checked={field.value}
									onCheckedChange={field.onChange}
								/>
							</FormControl>
							<div className="space-y-1 leading-none">
								<FormLabel>
									Mit der Registrierung stimme ich den
									Nutzungsbedingungen zu.
								</FormLabel>
								<FormMessage />
							</div>
						</FormItem>
					)}
				/>
				<div className="w-full pt-4">
					<InteractiveHoverButton type="submit" className="w-full">
						Registrieren
					</InteractiveHoverButton>
				</div>
			</form>
		</Form>
	);
}
