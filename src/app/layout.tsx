import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { SidebarProvider } from '@/components/ui/sidebar';
import { Footer } from '@/components/commons/footer';
import { Header } from '@/components/commons/header';
import { cookies } from 'next/headers';
import { QueryProvider } from '@/components/commons/query-provider';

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
}: Readonly<{
	children: React.ReactNode;
}>) {
	const cookieStore = await cookies();
	const defaultOpen = cookieStore.get('sidebar_state')?.value === 'true';

	return (
		<html lang="de-DE">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<Header />
				<SidebarProvider defaultOpen={defaultOpen}>
					<QueryProvider>
						<main className="relative w-full">{children}</main>
					</QueryProvider>
				</SidebarProvider>
				<Footer />
			</body>
		</html>
	);
}
