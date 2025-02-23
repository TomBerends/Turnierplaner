import React from 'react';

export default function Layout({
	children,
	tree,
	participants,
}: {
	children: React.ReactNode;
	tree: React.ReactNode;
	participants: React.ReactNode;
}) {
	return (
		<div className="flex justify-between">
			{children}
			<div className="flex flex-initial">{tree}</div>
			{participants}
		</div>
	);
}
