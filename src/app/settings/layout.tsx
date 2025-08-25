import { ReactNode } from 'react';
import { Nav } from './_components/nav';

export default function DashboardLayout({ children }: { children: ReactNode }) {
	return (
		<div className="flex flex-1 mx-5 my-4">
			<aside className="flex-[0.3]">
				<Nav />
			</aside>
			<div className="flex-1">
				<div className="max-w-[1000px]">{children}</div>
			</div>
		</div>
	);
}
