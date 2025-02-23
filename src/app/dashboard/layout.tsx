import { ReactNode } from 'react';
import { Nav } from '@/app/dashboard/_components/nav';

export default function DashboardLayout({
	children,
	modal,
}: {
	children: ReactNode;
	modal: ReactNode;
}) {
	return (
		<>
			<div className="mx-5 my-4 max-sm:flex max-sm:justify-center">
				<Nav />
			</div>
			{children}
			{modal}
		</>
	);
}
