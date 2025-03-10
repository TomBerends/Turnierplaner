import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Footer } from '@/components/commons/footer';
import { Header } from '@/components/commons/header';
import { QueryProvider } from '@/components/commons/query-provider';
import { ReactNode } from 'react';
import { Toaster } from '@/components/ui/sonner';

const geistSans = localFont({
	src: './_fonts/GeistVF.woff',
	variable: '--font-geist-sans',
	weight: '100 900',
});
const geistMono = localFont({
	src: './_fonts/GeistMonoVF.woff',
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
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<div className="flex flex-col min-h-screen">
					<Header />
					<QueryProvider>
						<main className="flex flex-col flex-1">
							<Toaster richColors position="bottom-right" />
							{children}
							{modal}
						</main>
					</QueryProvider>
				</div>
				<Footer />
			</body>
		</html>
	);
}
