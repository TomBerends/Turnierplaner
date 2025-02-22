import { ReactNode } from 'react';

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
	const matchOver = node.wonSetsA >= 2 || node.wonSetsB >= 2;
	const setsATextColor = matchOver
		? node.wonSetsA >= 2
			? 'text-red-600'
			: 'text-green-500'
		: undefined;
	const setsBTextColor = matchOver
		? node.wonSetsB >= 2
			? 'text-red-600'
			: 'text-green-500'
		: undefined;

	return (
		<>
			<div className="bg-white text-black border-primary-800 border text-center p-1 rounded-sm">
				{node.participantA.name}
			</div>
			<div className="text-primary-foreground py-1 px-2 rounded-sm font-semibold">
				<form className="space-x-1 flex items-center">
					<input
						type="number"
						name="wonSetsA"
						className={`w-10 text-center border border-gray-300 rounded p-1 ${setsATextColor} [&::-webkit-inner-spin-button]:appearance-none 
         [&::-webkit-outer-spin-button]:appearance-none`}
						placeholder="0"
					/>
					<span className="font-bold">:</span>
					<input
						type="number"
						name="wonSetsB"
						className={`w-10 text-center border border-gray-300 rounded p-1 ${setsBTextColor} [&::-webkit-inner-spin-button]:appearance-none 
         [&::-webkit-outer-spin-button]:appearance-none`}
						placeholder="0"
					/>
					<button type="submit" className="invisible"></button>
				</form>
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
