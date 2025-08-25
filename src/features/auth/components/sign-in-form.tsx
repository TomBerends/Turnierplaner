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
import { useLogin } from '@/features/auth/api/use-login';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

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
	const { mutate: login } = useLogin();
	const [showPassword, setShowPassword] = useState(false);

	const form = useForm<z.infer<typeof signInSchema>>({
		resolver: zodResolver(signInSchema),
		defaultValues: {
			email: '',
			password: '',
		},
	});

	const onSubmit = (values: z.infer<typeof signInSchema>) => {
		login({ json: values });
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
									<div className="relative">
										<Input
											type={
												name === 'password' &&
												showPassword
													? 'text'
													: type
											}
											placeholder={placeholder}
											{...field}
										/>
										{name === 'password' && (
											<button
												type="button"
												onClick={() =>
													setShowPassword(
														!showPassword,
													)
												}
												className="absolute inset-y-0 right-3 flex items-center"
											>
												{showPassword ? (
													<EyeOff size={20} />
												) : (
													<Eye size={20} />
												)}
											</button>
										)}
									</div>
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
