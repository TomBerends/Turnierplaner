import React from 'react';
import { AnimatedLink } from '@/components/commons/animated-link';
import Image from 'next/image';

export default function AboutUs() {
	return (
		<div
			className="relative min-h-screen py-12"
			style={{
				backgroundImage: "url('/images/tennis-wallpaper2.jpg')",
				backgroundSize: 'cover',
				backgroundPosition: 'center',
			}}
		>
			<div className="container mx-auto max-w-5xl px-6 relative z-10">
				<div className="bg-white bg-opacity-90 rounded-lg shadow-xl p-8">
					<h1 className="text-4xl font-extrabold text-gray-800 text-center mb-10">
						<span className="text-primary">Über Uns</span>
					</h1>

					<section className="text-lg text-gray-600 mb-8 leading-relaxed">
						<p className="mb-4">
							Willkommen bei unserem{' '}
							<span className="font-semibold text-primary">
								Tennisturnier-Planer
							</span>
							! Unsere Plattform wurde mit dem Ziel entwickelt,
							Turnierorganisatoren und Teilnehmern das Leben zu
							erleichtern. Wir wissen, wie zeitaufwendig die
							Planung und Durchführung eines reibungslosen
							Turniers sein kann. Daher haben wir ein intuitives
							System geschaffen, das die Organisation vereinfacht
							und für alle Beteiligten eine bessere Erfahrung
							bietet.
						</p>
					</section>

					<div className="border-b border-gray-300 my-6"></div>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
							Unsere Mission
						</h2>
						<p className="text-gray-600">
							Unsere Mission ist es, eine digitale Lösung
							anzubieten, die die Organisation und Teilnahme an
							Tennisturnieren revolutioniert. Durch eine
							benutzerfreundliche Oberfläche und intelligente
							Funktionen bieten wir eine Plattform, die sowohl für
							erfahrene Turnierleiter als auch für neue Spieler
							ideal ist.
						</p>
					</section>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
							Unsere Vision
						</h2>
						<p className="text-gray-600">
							Wir möchten die Art und Weise verändern, wie
							Tennisturniere organisiert werden. Unsere Plattform
							wächst stetig weiter, und wir arbeiten
							kontinuierlich an neuen Funktionen, um das Erlebnis
							für Turnierleiter und Spieler noch angenehmer zu
							gestalten.
						</p>
					</section>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
							Das Team
						</h2>
						<p className="text-gray-600 text-center mb-6">
							Hinter dieser Plattform stehen vier begeisterte
							Entwickler, die nicht nur die technische Umsetzung,
							sondern auch die Leidenschaft für den Tennissport
							teilen.
						</p>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							{[
								{
									name: 'Masen',
									role: 'Frontend & Datenbank',
									img: '/images/masen.jpg',
								},
								{
									name: 'Tom',
									role: 'Backend & Logik',
									img: '/images/tom.jpg',
								},
								{
									name: 'Fynn-Luca',
									role: 'Koordination & Performance',
									img: '/images/fynn-luca.jpg',
								},
								{
									name: 'Jan',
									role: 'Entwicklung & UI/UX Design',
									img: '/images/jan.jpg',
								},
							].map((person, index) => (
								<div
									key={index}
									className="flex items-center space-x-4 bg-gray-100 p-4 rounded-lg shadow-md"
								>
									<Image
										src={person.img}
										alt={person.name}
										width={64}
										height={64}
										className="w-16 h-16 rounded-full object-cover border-2 border-primary"
									/>
									<div>
										<p className="text-lg font-semibold text-gray-800">
											{person.name}
										</p>
										<p className="text-gray-600">
											{person.role}
										</p>
									</div>
								</div>
							))}
						</div>
					</section>

					<div className="border-b border-gray-300 my-6"></div>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4">
							Kontakt
						</h2>
						<ul className="list-none pl-0 text-gray-600 space-y-2">
							<li>
								<strong>E-Mail: </strong>
								<AnimatedLink href="mailto:management@ibs-turnierplaner.com">
									management@ibs-turnierplaner.com
								</AnimatedLink>
							</li>
							<li>
								<strong>Standort:</strong> Oldenburg,
								Deutschland
							</li>
						</ul>
					</section>
				</div>
			</div>
		</div>
	);
}
