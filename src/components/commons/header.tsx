import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { getSessionToken } from '@/features/auth/server/actions';
import { User } from 'lucide-react';
import Image from 'next/image';

export async function Header() {
	const sessionToken = await getSessionToken();
	return (
		<header className="w-full top-0 sticky z-50">
			<nav className="border-primary-400 bg-primary-700 py-2.5">
				<div className="mx-auto flex max-w-screen-xl items-center justify-between px-4">
					<Link
						href="/"
						className="self-center text-xl font-semibold whitespace-nowrap text-primary-foreground"
					>
						<Image
							src="/images/logo.png"
							width={50}
							height={3}
							alt="IBS-Turnierplaner Logo"
						/>
					</Link>
					<div className="flex-grow justify-center hidden md:flex">
						<ul className="flex space-x-8 font-medium">
							<Link
								href="/"
								className="text-primary-foreground hover:text-primary-400"
							>
								Home
							</Link>
							<Link
								href="/dashboard"
								className="text-primary-foreground hover:text-primary-400"
							>
								Dashboard
							</Link>
							<Link
								href="/dashboard/tournaments"
								className="text-primary-foreground hover:text-primary-400"
							>
								Turniere
							</Link>
							<Link
								href="/aboutus"
								className="text-primary-foreground hover:text-primary-400"
							>
								Über uns
							</Link>
						</ul>
					</div>
					{sessionToken ? (
						<HeaderComponentLoggedIn />
					) : (
						<HeaderComponentLoggedOut />
					)}
				</div>
			</nav>
		</header>
	);
}

function HeaderComponentLoggedOut() {
	return (
		<div className="flex space-x-4">
			<Button asChild>
				<Link href="/sign-up">Registrieren</Link>
			</Button>
			<Button asChild>
				<Link href="/sign-in">Login</Link>
			</Button>
		</div>
	);
}

function HeaderComponentLoggedIn() {
	return (
		<div className="flex space-x-4">
			<Button asChild>
				<Link href="/profile">
					<User />
				</Link>
			</Button>
		</div>
	);
}
