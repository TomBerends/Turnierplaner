import React from 'react';

export default function Impressum() {
	return (
		<div
			style={{
				fontFamily: 'var(--font-geist-sans)',
				padding: '40px',
				backgroundColor: '#f4f4f4',
				maxWidth: '800px',
				margin: 'auto',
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
					Berufsakademie für IT & Wirtschaft Oldenburg in Trägerschaft
					des
					<br />
					IBS IT & Business School Oldenburg e. V.
					<br />
					Industriestr. 6<br />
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
					Vertretungsberechtigter Vorstand:
				</h2>
				<p
					style={{
						color: '#444',
						fontSize: '1.1em',
						lineHeight: '1.6',
					}}
				>
					Masen Al Bayati
				</p>
			</div>

			<div style={{ marginBottom: '30px' }}>
				<h2 style={{ color: '#444', fontSize: '1.5em' }}>
					Registergericht:
				</h2>
				<p
					style={{
						color: '#444',
						fontSize: '1.1em',
						lineHeight: '1.6',
					}}
				>
					Amtsgericht Oldenburg
				</p>
			</div>

			<div style={{ marginBottom: '30px' }}>
				<h2 style={{ color: '#444', fontSize: '1.5em' }}>
					Verantwortlich im Sinne der Presse:
				</h2>
				<p
					style={{
						color: '#444',
						fontSize: '1.1em',
						lineHeight: '1.6',
					}}
				>
					Masen Al Bayati
					<br />
					IBS IT & Business School Oldenburg e. V.
					<br />
					Industriestraße 6<br />
					26121 Oldenburg
				</p>
			</div>
		</div>
	);
}
