'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { tournamentRegistrationSchema as tournamentRegistrationSchemaBase } from '@/features/tournament/schemas';
import { useForm } from 'react-hook-form';
import { useRegisterForTournament } from '../api/use-register-for-tournament';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

const tournamentRegistrationSchema = tournamentRegistrationSchemaBase.omit({
	tournamentID: true,
});

export function TournamentRegistrationForm({
	tournamentID,
}: {
	tournamentID: string;
}) {
	const { mutate: registerForTournament } = useRegisterForTournament();

	const form = useForm<z.infer<typeof tournamentRegistrationSchema>>({
		resolver: zodResolver(tournamentRegistrationSchema),
		defaultValues: {
			name: '',
			lk: 20,
		},
	});

	const onSubmit = (values: z.infer<typeof tournamentRegistrationSchema>) => {
		registerForTournament({
			json: {
				tournamentID,
				...values,
			},
		});
	};

	return (
		<Card className="w-[700px] mx-auto mt-10">
			<CardHeader>
				<CardTitle>Zum Turnier anmelden</CardTitle>
				<CardDescription>
					<span className="text-black">
						Melde Dich auf unserer Website an.
					</span>
					<Separator className="my-4" />
					<div className="flex gap-4">
						<Button asChild className="w-1/2">
							<Link href="/sign-in">Login</Link>
						</Button>
						<Button asChild className="w-1/2">
							<Link href="/sign-in">Registrieren</Link>
						</Button>
					</div>
					<Separator className="my-4" />
				</CardDescription>
			</CardHeader>
			<CardContent>
				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className="grid-2 grid-cols-2 gap-2"
					>
						<span className="text-black">
							Oder fülle die Felder aus, um Dich für das Turnier
							anzumelden.
						</span>
						<Separator className="my-2" />
						<FormField
							name="name"
							control={form.control}
							render={({ field }) => (
								<FormItem className="col-span-4">
									<FormLabel className="mb-1">Name</FormLabel>
									<FormControl>
										<Input
											{...field}
											placeholder="Namen eingeben"
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							name="lk"
							control={form.control}
							render={({ field }) => (
								<FormItem className="col-span-4">
									<FormLabel className="mb-1">
										Leistungsklasse
									</FormLabel>
									<FormControl>
										<Input
											{...field}
											placeholder="Leistungsklasse eingeben"
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<div className="col-span-2">
							<Button type="submit" className="w-full mt-4">
								Zum Turnier anmelden
							</Button>
						</div>
					</form>
				</Form>
			</CardContent>
		</Card>
	);
}
