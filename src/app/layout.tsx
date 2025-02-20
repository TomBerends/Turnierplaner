import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Footer } from '@/components/commons/footer';
import { Header } from '@/components/commons/header';
import { QueryProvider } from '@/components/commons/query-provider';
import { ReactNode } from 'react';

const geistSans = localFont({
	src: './fonts/GeistVF.woff',
	variable: '--font-geist-sans',
	weight: '100 900',
});
const geistMono = localFont({
	src: './fonts/GeistMonoVF.woff',
	variable: '--font-geist-mono',
	weight: '100 900',
});

export const metadata: Metadata = {
	title: 'IBS Turnierplaner',
};

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1.0,
	colorScheme: 'dark',
};

export default async function RootLayout({
	children,
	modal,
}: Readonly<{
	children: ReactNode;
	modal: ReactNode;
}>) {
	return (
		<html lang="de-DE">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased text-primary-foreground`}
			>
				<Header />
				<QueryProvider>
					<main className="relative w-full min-h-screen">
						{children}
						{modal}
					</main>
				</QueryProvider>
				<Footer />
			</body>
		</html>
	);
}
