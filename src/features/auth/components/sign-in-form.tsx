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
import { signInSchema } from '@/features/auth/schemas';
import { useSignIn } from '@/features/auth/api/use-sign-in';

interface InputFieldData {
	label: string;
	name: 'email' | 'password';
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
];

export function SignInForm() {
	const { mutate } = useSignIn();

	const form = useForm<z.infer<typeof signInSchema>>({
		resolver: zodResolver(signInSchema),
		defaultValues: {
			email: '',
			password: '',
		},
	});

	const onSubmit = (values: z.infer<typeof signInSchema>) => {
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
						Anmelden
					</InteractiveHoverButton>
				</div>
			</form>
		</Form>
	);
}
