import { ReactNode } from 'react';
import { ScoreInput } from '@/app/tournament/[tournamentID]/(view)/@tree/_components/score-input';

export function Bracket({
	children,
	treeIdx,
	rowStart,
	colStart,
	rowEnd,
	colEnd,
}: {
	children?: ReactNode;
	treeIdx: number;
	rowStart: number;
	colStart: number;
	rowEnd: number;
	colEnd: number;
}) {
	return (
		<div
			key={treeIdx}
			style={{
				gridArea: `${rowStart} / ${colStart} / ${rowEnd} / ${colEnd}`,
			}}
			className="flex justify-between items-center bg-primary border-2 border-white text-white p-2 rounded-md"
		>
			{children}
		</div>
	);
}

// @ts-expect-error asdkjands
export function MatchBracketContent({ node }) {
	return (
		<>
			<div className="bg-white text-black border-primary-800 border text-center p-1 rounded-sm">
				{node.participantA.name}
			</div>
			<div className="text-primary-foreground py-1 px-2 rounded-sm font-semibold">
				<ScoreInput node={node} />
			</div>
			<div className="bg-white text-black border-primary-800 border text-center p-1 rounded-sm">
				{node.participantB.name}
			</div>
		</>
	);
}

// @ts-expect-error asdkjands
export function ByeBracketContent({ node }) {
	return (
		<>
			<div className="bg-white text-black border-primary-800 border text-center p-1 rounded-sm">
				{node.participant.name}
			</div>
			<div className="bg-gray-300 text-gray-800 text-black border-primary-800 border text-center p-1 rounded-sm">
				Kein Gegner
			</div>
		</>
	);
}
