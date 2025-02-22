import React from 'react';
import { AnimatedLink } from '@/components/commons/animated-link';

export default function AboutUs() {
	return (
		<div className="bg-gradient-to-r from-gray-50 to-gray-100 min-h-screen py-12">
			<div className="container mx-auto max-w-5xl px-6">
				<div className="bg-white rounded-lg shadow-xl p-8">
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
						<h2 className="text-2xl font-bold text-gray-800 mb-4">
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
						<h2 className="text-2xl font-bold text-gray-800 mb-4">
							Das Team
						</h2>
						<p className="text-gray-600 mb-4">
							Hinter dieser Plattform stehen vier begeisterte
							Entwickler, die nicht nur die technische Umsetzung,
							sondern auch die Leidenschaft für den Tennissport
							teilen.
						</p>
						<ul className="list-disc list-inside text-gray-600">
							<li>
								<strong>Masen</strong> – Frontend & Datenbank
							</li>
							<li>
								<strong>Tom</strong> – Backend & Logik
							</li>
							<li>
								<strong>Fynn-Luca</strong> – Koordination &
								Performance
							</li>
							<li>
								<strong>Jan</strong> – Entwicklung & UI/UX
								Design
							</li>
						</ul>
					</section>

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
