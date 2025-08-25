import { UserDocument } from '@/models/user';
import { getUser } from '@/features/auth/server/actions';
import { redirect } from 'next/navigation';
import { ReactNode } from 'react';
import { Nav } from './_components/nav';

export default async function DashboardLayout({
	children,
	modal,
}: {
	children: ReactNode;
	modal: ReactNode;
}) {
	const user: UserDocument | null = await getUser();
	if (!user) {
		redirect('/sign-in');
	}
	return (
		<>
			<div className="mx-10">
				<div className="my-4 max-sm:flex max-sm:justify-center">
					<Nav />
				</div>
				{children}
			</div>
			{modal}
		</>
	);
}
