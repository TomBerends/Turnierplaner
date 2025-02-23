'use client';

import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

export default function Kontakt() {
	const [formData, setFormData] = useState({
		firstName: '',
		lastName: '',
		email: '',
		message: '',
	});

	const [status, setStatus] = useState<string>(''); // Status für Erfolg/Fehler

	// Eingaben speichern
	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const { name, value } = e.target;
		setFormData((prevData) => ({ ...prevData, [name]: value }));
	};

	// Formular absenden
	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		// Die E-Mail-Adresse zur Nachricht hinzufügen
		const messageWithEmail = `${formData.message}\n\nAbsender E-Mail: ${formData.email}`;

		const templateParams = {
			from_name: `${formData.firstName} ${formData.lastName}`,
			from_email: formData.email,
			message: messageWithEmail, // Die Nachricht mit der E-Mail-Adresse
		};

		emailjs
			.send(
				'service_kli2jyf', // Deine Service ID
				'template_mlmksbc', // Deine Template ID
				templateParams,
				'9jwL6qCk8vpq-OQGR', // Dein Public Key
			)
			.then(
				(response) => {
					console.log('Erfolg!', response.status, response.text);
					setStatus('✅ Nachricht erfolgreich gesendet!');
					setFormData({
						firstName: '',
						lastName: '',
						email: '',
						message: '',
					});
				},
				(error) => {
					console.error('Fehler:', error);
					setStatus('❌ Nachricht konnte nicht gesendet werden.');
				},
			);
	};

	return (
		<div style={containerStyle}>
			<div style={formContainerStyle}>
				<div style={contactInfoStyle}>
					<h2 style={{ fontWeight: 'bold', fontSize: '1.5em' }}>
						Kontaktdaten
					</h2>
					<br />
					<p>
						Berufsakademie für IT & Wirtschaft Oldenburg
						<br />
						in Trägerschaft des IBS IT & Business School Oldenburg
						e.V.
						<br />
						Industriestr. 6
						<br />
						26121 Oldenburg
						<br />
						<br />
						E-Mail:{' '}
						<a
							href="mailto:fynn-luca.schmitz@student.ibs-ol.de"
							style={{ color: '#0073e6' }}
						>
							<br />
							help@ibs-turnierplaner.com
						</a>
					</p>
				</div>

				<div style={formStyle}>
					<h1
						style={{
							textAlign: 'center',
							fontWeight: 'bold',
							fontSize: '1.5em',
						}}
					>
						Kontaktformular
					</h1>

					<form onSubmit={handleSubmit}>
						<label>Vorname:</label>
						<input
							type="text"
							name="firstName"
							value={formData.firstName}
							onChange={handleChange}
							required
							style={inputStyle}
						/>

						<label>Nachname:</label>
						<input
							type="text"
							name="lastName"
							value={formData.lastName}
							onChange={handleChange}
							required
							style={inputStyle}
						/>

						<label>E-Mail:</label>
						<input
							type="email"
							name="email"
							value={formData.email}
							onChange={handleChange}
							required
							style={inputStyle}
						/>

						<label>Nachricht:</label>
						<textarea
							name="message"
							value={formData.message}
							onChange={handleChange}
							required
							style={{
								...inputStyle,
								height: '100px',
								resize: 'vertical',
							}}
						/>

						<button type="submit" style={buttonStyle}>
							Senden
						</button>
					</form>

					{status && (
						<p style={{ textAlign: 'center', marginTop: '10px' }}>
							{status}
						</p>
					)}
				</div>
			</div>
		</div>
	);
}

// Stile für das Layout
const containerStyle = {
	display: 'flex',
	justifyContent: 'center',
	alignItems: 'center',
	minHeight: '100vh',
	fontFamily: 'var(--font-geist-sans)',
	backgroundColor: '#f4f4f4',
};

const formContainerStyle = {
	display: 'flex',
	justifyContent: 'space-between',
	padding: '40px',
	backgroundColor: '#fff',
	maxWidth: '900px',
	width: '100%',
	borderRadius: '8px',
	boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
};

const contactInfoStyle = {
	flex: 1,
	marginRight: '30px',
	paddingRight: '20px',
	borderRight: '1px solid #ccc',
};

const formStyle = {
	flex: 2,
	paddingLeft: '20px',
};

const inputStyle = {
	width: '100%',
	padding: '8px',
	fontSize: '1em',
	marginBottom: '15px',
	borderRadius: '4px',
	border: '1px solid #ccc',
	backgroundColor: '#fff',
};

const buttonStyle = {
	width: '100%',
	padding: '10px',
	backgroundColor: '#10b981',
	color: '#fff',
	border: 'none',
	borderRadius: '4px',
	fontSize: '1em',
	cursor: 'pointer',
};
