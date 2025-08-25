import { AnimatedLink } from '@/components/commons/animated-link';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';

export default function Privacy() {
	return (
		<div className="bg-gradient-to-r from-gray-50 to-gray-100 py-12">
			<div className="container mx-auto max-w-5xl px-6">
				<div className="bg-white rounded-lg shadow-xl p-8">
					<h1 className="text-4xl font-extrabold text-gray-800 text-center mb-10">
						<span className="text-primary">
							Datenschutzerklärung
						</span>
					</h1>

					<section className="text-lg text-gray-600 mb-8 leading-relaxed">
						<p className="mb-4">
							Willkommen beim{' '}
							<span className="font-semibold text-primary">
								IBS Turnierplaner
							</span>
							! Ihre Privatsphäre hat für uns höchste Priorität.
							Dieses Dokument erklärt, wie wir Ihre Daten
							erfassen, verwenden und schützen, um Transparenz und
							Vertrauen zu gewährleisten.
						</p>
						<p>
							Durch die Nutzung unserer Dienste stimmen Sie den in
							dieser Datenschutzerklärung beschriebenen
							Bedingungen zu.
						</p>
					</section>

					<div className="border-b border-gray-300 my-6"></div>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								1
							</span>
							Erhobene Daten
						</h2>
						<ul className="list-inside list-disc text-gray-600 pl-4 space-y-2">
							<li>
								<strong>Kontoinformationen:</strong> Name,
								E-Mail-Adresse, Profilbild.
							</li>
							<li>
								<strong>Automatisch erfasste Daten:</strong>{' '}
								Geräteinformationen, IP-Adresse, Nutzungsdaten.
							</li>
						</ul>
					</section>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								2
							</span>
							Verwendung Ihrer Daten
						</h2>
						<p className="text-gray-600 leading-relaxed">
							Ihre Daten werden verwendet, um unsere Dienste
							bereitzustellen und zu verbessern, Ihre Erfahrung zu
							personalisieren, Sicherheit zu gewährleisten und
							gesetzliche Verpflichtungen zu erfüllen.
						</p>
					</section>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								3
							</span>
							Datenweitergabe und Drittanbieter-Zugriff
						</h2>
						<p className="text-gray-600 mb-4">
							Wir verkaufen Ihre Daten. Allerdings können sie
							geteilt werden mit:
						</p>
						<ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
							<li>TomboWombo</li>
							<li>Fynn-Luca Schmiddi</li>
							<li>Jan Eriksen</li>
							<li>MaisMais</li>
						</ul>
					</section>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								4
							</span>
							Konto löschen
						</h2>
						<p className="text-gray-600 mb-4">
							Sie können Ihr Konto jederzeit löschen. So geht’s:
						</p>
						<ol className="list-decimal list-inside pl-4 text-gray-600 space-y-2">
							<li>
								Gehen Sie zum Ende des Dokuments und klicken sie
								auf <strong>Meine Daten löschen</strong>.
							</li>
						</ol>
						<p className="text-gray-600 mt-4">
							Oder senden Sie eine Löschanfrage an:
							<AnimatedLink href="mailto:help@ibs-turnierplaner.com">
								help@ibs-turnierplaner.com
							</AnimatedLink>
							.
						</p>
					</section>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								5
							</span>
							Kontakt
						</h2>
						<ul className="list-none pl-0 text-gray-600 space-y-2">
							<li>
								<strong>E-Mail: </strong>
								<AnimatedLink href="mailto:help@ibs-turnierplaner.com">
									help@ibs-turnierplaner.com
								</AnimatedLink>
								.
							</li>
							<li>
								<strong>Adresse: </strong> Oldenburg,
								Deutschland
							</li>
						</ul>
					</section>

					<section className="mt-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								6
							</span>
							Datenlöschungsformular
						</h2>
						<p className="text-gray-600 mb-4">
							Reichen Sie Ihren Antrag auf Datenlöschung über den
							folgenden Link ein:
						</p>
						<Button asChild>
							<Link href="#">Meine Daten löschen</Link>
						</Button>
					</section>
				</div>
			</div>
		</div>
	);
}
