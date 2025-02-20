import { ReactNode } from 'react';
import { Nav } from '@/app/dashboard/_components/nav';

export default function DashboardLayout({ children }: { children: ReactNode }) {
	return (
		<>
			<div className="mx-5 my-4 max-sm:flex max-sm:justify-center">
				<Nav />
			</div>
			<div className="text-black">{children}</div>
		</>
	);
}
