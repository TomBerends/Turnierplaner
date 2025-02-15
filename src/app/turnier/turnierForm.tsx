'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { turnierSchema } from '@/features/tournament/schemas';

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
import { useRouter } from 'next/navigation';
import { UseTournament } from '@/features/tournament/api/use-tournament';

export function TurnierForm() {
	const { mutate } = UseTournament();

	const form = useForm<z.infer<typeof turnierSchema>>({
		resolver: zodResolver(turnierSchema),
		defaultValues: {
			name: '',
			admins: [''],
			startDate: new Date(),
			endDate: new Date(),
			maxNumberOfParticipants: 2,
			requirePlayerLicense: false,
			applicationType: 'adminOnly',
		},
	});

	const router = useRouter();

	const onSubmit = (values: z.infer<typeof turnierSchema>) => {
		console.log(values);
		mutate({ json: values });
		router.push('/dashboard'); // Navigiere nach dem Absenden zum Dashboard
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
						{/* Turniername */}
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

						{/* Admins */}
						<FormField
							name="admins"
							control={form.control}
							render={({ field }) => (
								<FormItem>
									<FormLabel>Admins</FormLabel>
									<FormControl>
										<Input
											{...field}
											placeholder="Admin-E-Mail eingeben"
											onChange={(e) =>
												field.onChange([e.target.value])
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						{/* Maximale Teilnehmer */}
						<FormField
							name="maxNumberOfParticipants"
							control={form.control}
							render={({ field }) => (
								<FormItem>
									<FormLabel>Maximale Teilnehmer</FormLabel>
									<FormControl>
										<Input
											type="number"
											{...field}
											onChange={(e) =>
												field.onChange(
													Number(e.target.value),
												)
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						{/* Startdatum */}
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

						{/* Enddatum */}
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

						{/* Turnierlizenz */}
						<FormField
							name="requirePlayerLicense"
							control={form.control}
							render={({ field }) => (
								<FormItem>
									<FormLabel>
										Spielerlizenz erforderlich?
									</FormLabel>
									<FormControl>
										<select
											{...field}
											className="border rounded px-3 py-2 w-full bg-white text-black"
											value={
												field.value ? 'true' : 'false'
											} // Setzt den Wert als String 'true' oder 'false'
											onChange={(e) =>
												field.onChange(
													e.target.value === 'true',
												)
											} // Umwandlung in Boolean
										>
											<option value="true">Ja</option>
											<option value="false">Nein</option>
										</select>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						{/* Bewerbungsart */}
						<FormField
							name="applicationType"
							control={form.control}
							render={({ field }) => (
								<FormItem>
									<FormLabel>Bewerbungsart</FormLabel>
									<FormControl>
										<select
											{...field}
											className="border rounded px-3 py-2 w-full bg-white text-black"
										>
											<option value="adminOnly">
												Nur Admin
											</option>
											<option value="linkRequest">
												Link mit Anfrage
											</option>
											<option value="link">
												Freier Link
											</option>
										</select>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						{/* Button */}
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
