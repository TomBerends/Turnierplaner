'use client';
import { Button } from '@/components/ui/button';
import { useLogout } from '@/features/auth/api/use-logout';
import { useRouter } from 'next/navigation';

export function LogoutButton() {
	const { mutate: logout } = useLogout();
	const router = useRouter();

	return (
		<Button
			variant="destructive"
			onClick={() => {
				logout(undefined, {
					onSuccess: () => {
						router.push('/');
					},
				});
			}}
		>
			Ausloggen
		</Button>
	);
}
