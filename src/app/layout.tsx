import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/commons/app-sidebar';
import { Footer } from '@/components/commons/footer';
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
				<SidebarProvider defaultOpen={defaultOpen}>
					<AppSidebar />
					<QueryProvider>
						<main className="relative w-full">
							<SidebarTrigger className="absolute top-6 left-6 z-40 text-primary-500 hover:text-primary-500 bg-white hover:bg-gray-300 shadow-lg" />
							{children}
						</main>
					</QueryProvider>
				</SidebarProvider>
				<Footer/>
			</body>
		</html>
	);
}
