import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { AnimatedLink } from '@/components/commons/animated-link';
import { getSessionToken, getUser } from '@/features/auth/server/actions';
import { redirect } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { UserDocument } from '@/models/user';
import { dbConnection } from '@/lib/db-connection';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LogoutButton } from './logout-button';

export default async function ProfilePage() {
	await dbConnection();

	const session = await getSessionToken();
	if (!session) {
		redirect('/sign-in');
	}

	const user: UserDocument | null = await getUser();
	if (!user) {
		redirect('/sign-in');
	}

	return (
		<div className="flex items-center justify-center min-h-screen">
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
						<p className="text-sm text-gray-500">{user.lk}</p>
					</div>
					<div className="flex gap-4 mt-6">
						<Button variant="default" className="px-6 py-2">
							Profil bearbeiten
						</Button>
						<AnimatedLink href="/">
							Zurück zur Startseite
						</AnimatedLink>
					</div>
					<LogoutButton />
				</CardContent>
			</Card>
		</div>
	);
}
