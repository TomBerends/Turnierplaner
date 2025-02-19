import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { AnimatedLink } from '@/components/commons/animated-link';
import { getSessionToken, getUser } from '@/features/auth/actions';
import { redirect } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { UserDocument } from '@/models/user';
import { dbConnection } from '@/lib/db-connection';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'; // Import Avatar-Komponente

export default async function ProfilePage() {
	await dbConnection();

	// Nutzer-Session abrufen
	const session = await getSessionToken();
	if (!session) {
		redirect('/sign-in');
	}

	// Benutzerdaten abrufen
	const user: UserDocument | null = await getUser();
	if (!user) {
		redirect('/sign-in'); // Falls kein Benutzer gefunden wird
	}

	return (
		<div className="min-h-screen flex items-center justify-center">
			<Card variant="fancy" className="w-full max-w-md p-6 shadow-lg">
				<CardHeader className="items-center text-center">
					<CardTitle className="text-xl font-semibold">
						Willkommen, {user?.username}!
					</CardTitle>
				</CardHeader>
				<CardContent className="flex flex-col items-center gap-4">
					<Separator className="w-full my-2" />{' '}
					{/* Trennstrich vor den Profilinfos */}
					<div className="flex flex-col items-center gap-2">
						<Avatar className="w-24 h-24 border-2 border-gray-300 shadow-md">
							<AvatarImage
								src={user.avatarSrc || ''}
								alt="Profilbild"
							/>
							<AvatarFallback>
								{user.username?.charAt(0)?.toUpperCase()}
							</AvatarFallback>
						</Avatar>
						<p className="text-lg font-medium">{user.username}</p>
						<p className="text-sm text-gray-500">{user.email}</p>
					</div>
					<div className="flex gap-4 mt-6">
						<Button variant="default" className="px-6 py-2">
							Profil bearbeiten
						</Button>
						<AnimatedLink
							href="/"
							className="px-6 py-2 text-blue-500 hover:underline"
						>
							Zurück zur Startseite
						</AnimatedLink>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
