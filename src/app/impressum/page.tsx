import React from 'react';

export default function Impressum() {
	return (
		<div
			style={{
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				minHeight: '100vh',
				fontFamily: 'var(--font-geist-sans)',
				backgroundColor: '#f4f4f4',
			}}
		>
			<div
				style={{
					padding: '40px',
					backgroundColor: '#fff',
					maxWidth: '800px',
					width: '100%',
					borderRadius: '8px',
					boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
				}}
			>
				<h1
					style={{
						textAlign: 'center',
						color: '#333',
						fontSize: '2em',
						marginBottom: '20px',
					}}
				>
					Impressum
				</h1>

				<div style={{ marginBottom: '30px' }}>
					<h2 style={{ color: '#444', fontSize: '1.5em' }}>
						Kontaktdaten:
					</h2>
					<p
						style={{
							color: '#444',
							fontSize: '1.1em',
							lineHeight: '1.6',
						}}
					>
						Berufsakademie für IT & Wirtschaft Oldenburg in
						Trägerschaft des
						<br />
						IBS IT & Business School Oldenburg e. V.
						<br />
						Industriestr. 6
						<br />
						26121 Oldenburg
						<br />
						E-Mail:{' '}
						<a
							href="mailto:fynn-luca.schmitz@student.ibs-ol.de"
							style={{ color: '#0073e6' }}
						>
							fynn-luca.schmitz@student.ibs-ol.de
						</a>
					</p>
				</div>

				<div style={{ marginBottom: '30px' }}>
					<h2 style={{ color: '#444', fontSize: '1.5em' }}>
						Verantwortlich für die Website:
					</h2>
					<p
						style={{
							color: '#444',
							fontSize: '1.1em',
							lineHeight: '1.6',
						}}
					>
						Fynn-Luca Schmitz
						<br />
						Tom Berends
						<br />
						Jan Eriksen
						<br />
						Masen Al Bayati
					</p>
				</div>

				<div style={{ marginBottom: '30px' }}>
					<h2 style={{ color: '#444', fontSize: '1.5em' }}>
						Haftungsausschluss:
					</h2>
					<p
						style={{
							color: '#444',
							fontSize: '1.1em',
							lineHeight: '1.6',
						}}
					>
						Die Inhalte dieser Website wurden mit größter Sorgfalt
						erstellt. Für die Richtigkeit, Vollständigkeit und
						Aktualität der Inhalte übernehmen wir jedoch keine
						Haftung. Als Diensteanbieter sind wir gemäß § 7 Abs. 1
						TMG für eigene Inhalte auf dieser Website
						verantwortlich. Nach den §§ 8 bis 10 TMG sind wir jedoch
						nicht verpflichtet, übermittelte oder gespeicherte
						fremde Informationen zu überwachen oder nach Umständen
						zu forschen, die auf eine rechtswidrige Tätigkeit
						hinweisen.
						<br />
						<br />
						Externe Links: Diese Website enthält Links zu externen
						Webseiten, auf deren Inhalte wir keinen Einfluss haben.
						Für die Inhalte der verlinkten Seiten sind
						ausschließlich deren Betreiber verantwortlich.
					</p>
				</div>
			</div>
		</div>
	);
}
