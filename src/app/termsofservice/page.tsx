import React from 'react';
import { Button } from '@/components/ui/button';
import { AnimatedLink } from '@/components/commons/animated-link';
import Link from 'next/link';

export default function TermsOfService() {
	return (
		<div className="bg-gradient-to-r from-gray-50 to-gray-100 py-12">
			<div className="container mx-auto max-w-5xl px-6">
				<div className="bg-white rounded-lg shadow-xl p-8">
					<h1 className="text-4xl font-extrabold text-gray-800 text-center mb-10">
						<span className="text-primary">
							Nutzungsbedingungen
						</span>
					</h1>

					<section className="text-lg text-gray-600 mb-8 leading-relaxed">
						<p className="mb-4">
							Willkommen beim{' '}
							<span className="font-semibold text-primary">
								IBS Turnierplaner
							</span>
							! Durch die Nutzung dieser Website erklären Sie sich
							mit den folgenden Nutzungsbedingungen einverstanden.
							Falls Sie diesen Bedingungen nicht zustimmen, bitten
							wir Sie, unsere Dienste nicht zu nutzen.
						</p>
					</section>

					<div className="border-b border-gray-300 my-6"></div>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								1
							</span>
							Allgemeine Bestimmungen
						</h2>
						<p className="text-gray-600">
							- Die Nutzung der Website erfolgt auf eigenes
							Risiko.
							<br />
							- Sie müssen mindestens 18 Jahre alt sein oder die
							Zustimmung eines Erziehungsberechtigten haben.
							<br />- Jeglicher Missbrauch der Dienste ist
							untersagt.
						</p>
					</section>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								2
							</span>
							Geistiges Eigentum
						</h2>
						<p className="text-gray-600">
							Alle Inhalte dieser Website, einschließlich Texte,
							Bilder, Logos und Software, sind urheberrechtlich
							geschützt. Sie dürfen ohne Genehmigung nicht kopiert
							oder verbreitet werden.
						</p>
					</section>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								3
							</span>
							Haftungsbeschränkung
						</h2>
						<p className="text-gray-600">
							Wir übernehmen keine Gewähr für die Richtigkeit,
							Vollständigkeit oder Verfügbarkeit der
							bereitgestellten Inhalte. Jegliche Nutzung erfolgt
							auf eigenes Risiko.
						</p>
					</section>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								4
							</span>
							Beendigung der Nutzung
						</h2>
						<p className="text-gray-600">
							Wir behalten uns das Recht vor, Ihr Konto oder Ihren
							Zugriff auf die Website ohne Vorankündigung zu
							sperren, falls Sie gegen diese Bedingungen
							verstoßen.
						</p>
					</section>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								5
							</span>
							Anwendbares Recht
						</h2>
						<p className="text-gray-600">
							Diese Nutzungsbedingungen unterliegen dem Recht von
							Deutschland. Streitigkeiten werden vor den
							zuständigen Gerichten in Oldenburg verhandelt.
						</p>
					</section>

					<section className="mb-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								6
							</span>
							Kontakt
						</h2>
						<ul className="list-none pl-0 text-gray-600 space-y-2">
							<li>
								<strong>E-Mail:</strong>
								<AnimatedLink href="mailto:help@ibs-turnierplaner.com">
									help@ibs-turnierplaner.com
								</AnimatedLink>
								.
							</li>
							<li>
								<strong>Adresse:</strong> Oldenburg, Deutschland
							</li>
						</ul>
					</section>

					<section className="mt-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								7
							</span>
							Datenlöschung
						</h2>
						<p className="text-gray-600 mb-4">
							Sie können Ihr Konto jederzeit löschen. Senden Sie
							dazu eine Anfrage an:{' '}
							<AnimatedLink href="mailto:help@ibs-turnierplaner.com">
								help@ibs-turnierplaner.com
							</AnimatedLink>
							.
						</p>
						<p className="text-gray-600">
							Oder drücken Sie auf den Button am Ende des
							Formulars.
						</p>
					</section>

					<section className="mt-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
							<span className="bg-primary text-white w-8 h-8 flex justify-center items-center rounded-full mr-3">
								8
							</span>
							Datenlöschungsformular
						</h2>
						<p className="text-gray-600 mb-4">
							Reichen Sie Ihren Antrag auf Datenlöschung über den
							folgenden Button ein:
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
