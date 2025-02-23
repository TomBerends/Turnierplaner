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
				<div className="flex flex-col flex-initial">
					<div className="flex-initial">{tree}</div>
					<div className="flex-initial mx-4 mt-3">{children}</div>
				</div>
				{participants}
			</div>
		</>
	);
}
