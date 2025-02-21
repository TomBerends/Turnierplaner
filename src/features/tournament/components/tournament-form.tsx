'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Datepicker } from '@/components/commons/datepicker';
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
import { useCreateTournament } from '@/features/tournament/api/use-create-tournament';
import { tournamentCreationSchema } from '@/features/tournament/schemas';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { ApplicationType } from '@/models/attributes/application-type';

export function TournamentForm() {
	const { mutate: createTournament } = useCreateTournament();

	const form = useForm<z.infer<typeof tournamentCreationSchema>>({
		resolver: zodResolver(tournamentCreationSchema),
		defaultValues: {
			name: '',
			startDate: new Date(),
			endDate: new Date(),
			maxNumberOfParticipants: 2,
			applicationType: ApplicationType.ADMIN_ONLY,
			city: '',
			postalCode: '',
			street: '',
		},
	});

	const onSubmit = (values: z.infer<typeof tournamentCreationSchema>) => {
		createTournament({ json: values });
	};

	return (
		<Card className="w-[700px] mx-auto mt-10">
			<CardHeader>
				<CardTitle>Turnier erstellen</CardTitle>
				<CardDescription>
					Fülle das Formular aus, um dein Turnier zu erstellen.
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
									<FormLabel>Turniername</FormLabel>
									<FormControl>
										<Input
											{...field}
											placeholder="Turniernamen eingeben"
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<Controller
							name="startDate"
							control={form.control}
							render={({ field }) => (
								<FormItem>
									<FormLabel>Turnierdatum</FormLabel>
									<FormControl>
										<Datepicker
											selected={field.value}
											onSelect={field.onChange}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<Controller
							name="endDate"
							control={form.control}
							render={({ field }) => (
								<FormItem>
									<FormLabel>Ende der Anmeldefrist</FormLabel>
									<FormControl>
										<Datepicker
											selected={field.value}
											onSelect={field.onChange}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							name="applicationType"
							control={form.control}
							render={({ field }) => (
								<FormItem>
									<FormLabel>Bewerbungsart</FormLabel>
									<Select
										name={field.name}
										defaultValue={field.value}
										value={field.value}
										onValueChange={field.onChange}
									>
										<FormControl>
											<SelectTrigger>
												<SelectValue
													onBlur={field.onBlur}
													ref={field.ref}
													placeholder="Wähle eine Bewerbungsart aus"
												/>
											</SelectTrigger>
										</FormControl>
										<SelectContent>
											<SelectItem value="adminOnly">
												Nur Admin
											</SelectItem>
											<SelectItem value="linkRequest">
												Beantragung durch Link
											</SelectItem>
											<SelectItem value="link">
												Registrierung durch Link
											</SelectItem>
										</SelectContent>
									</Select>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							name="maxNumberOfParticipants"
							control={form.control}
							render={({ field }) => (
								<FormItem>
									<FormLabel>Maximale Teilnehmer</FormLabel>
									<FormControl>
										<Input type="number" {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							name="street"
							control={form.control}
							render={({ field }) => (
								<FormItem className="col-span-2">
									<FormLabel>Straße</FormLabel>
									<FormControl>
										<Input
											{...field}
											placeholder="Straße eingeben"
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							name="postalCode"
							control={form.control}
							render={({ field }) => (
								<FormItem>
									<FormLabel>PLZ</FormLabel>
									<FormControl>
										<Input
											{...field}
											placeholder="Postleitzahl eingeben"
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							name="city"
							control={form.control}
							render={({ field }) => (
								<FormItem>
									<FormLabel>Ort</FormLabel>
									<FormControl>
										<Input
											{...field}
											placeholder="Ort eingeben"
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<div className="col-span-2">
							<Button type="submit" className="w-full mt-4">
								Turnier erstellen
							</Button>
						</div>
					</form>
				</Form>
			</CardContent>
		</Card>
	);
}
