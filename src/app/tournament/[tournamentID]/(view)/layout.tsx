import { ReactNode } from 'react';

export default function Layout({
	children,
	modal,
	tree,
	participants,
}: {
	children: ReactNode;
	modal: ReactNode;
	tree: ReactNode;
	participants: ReactNode;
}) {
	return (
		<>
			<div className="absolute">{modal}</div>
			<div className="flex justify-between">
				{children}
				<div className="flex flex-initial">{tree}</div>
				{participants}
			</div>
		</>
	);
}
