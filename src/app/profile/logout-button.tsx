'use client';
import { Button } from '@/components/ui/button';
import { useLogout } from '@/features/auth/api/use-logout';

export function LogoutButton() {
	const { mutate: logout } = useLogout();

	return (
		<Button variant="destructive" onClick={() => logout()}>
			Ausloggen
		</Button>
	);
}
