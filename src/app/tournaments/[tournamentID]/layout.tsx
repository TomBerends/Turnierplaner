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
		<>
			{children}
			{tree}
			{participants}
		</>
	);
}
