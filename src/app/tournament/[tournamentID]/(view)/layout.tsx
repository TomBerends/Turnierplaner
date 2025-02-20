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
			{children}
			{modal}
			{tree}
			{participants}
		</>
	);
}
