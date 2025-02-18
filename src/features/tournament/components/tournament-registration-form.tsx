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
					Gib deinen Namen und ggf. deine Leistungsklasse ein, um Dich
					für das Turnier anzumelden.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className="grid grid-cols-2 gap-4"
					>
						<FormField
							name="name"
							control={form.control}
							render={({ field }) => (
								<FormItem className="col-span-2">
									<FormLabel>Name</FormLabel>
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
								<FormItem className="col-span-2">
									<FormLabel>Leistungsklasse</FormLabel>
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
								Anmelden
							</Button>
						</div>
					</form>
				</Form>
			</CardContent>
		</Card>
	);
}
