import {
	Bracket,
	ByeBracketContent,
	MatchBracketContent,
} from '@/app/tournament/[tournamentID]/(view)/@tree/_components/bracket';

// @ts-expect-error types in backend needed
export function TreeView({ tree }) {
	const M = tree.nodes.length; // number of matches
	if (M === 0) {
		return undefined;
	}
	const N = M + 1; // number of participants
	const R = Math.log2(N); // number of rounds
	const GR = N / 2; // number of grid rows
	const GC = 2 * R - 1; // number of grid columns
	const bracketToConnectionRatio = 3;

	function generateTreeContainerStyle() {
		return {
			aspectRatio: `${bracketToConnectionRatio + ((bracketToConnectionRatio + 1) * (GC - 1)) / 2} / ${GC}`,
			display: 'grid',
			gridTemplateColumns:
				` ${bracketToConnectionRatio}fr 1fr`.repeat((GC - 1) / 2) +
				` ${bracketToConnectionRatio}fr`,
			gridTemplateRows: `repeat(${GR}, 1fr)`,
			gridColumnGap: '0px',
			gridRowGap: '0px',
		};
	}

	function generateBracketElements() {
		const elements = [];

		let treeIdx = 0;
		for (let round = R; round >= 1; round--) {
			const bracketsInRound = N >> round;
			const rowInc = 1 << (round - 1);
			const colStart = 2 * round - 1;
			const colEnd = colStart + 1;

			let rowStart = 1;
			for (let i = 0; i < bracketsInRound; i++) {
				const rowEnd = rowStart + rowInc;

				const node = tree.nodes[treeIdx];
				if (node && node.type === 'match') {
					elements.push(
						<Bracket
							treeIdx={treeIdx}
							rowStart={rowStart}
							colStart={colStart}
							rowEnd={rowEnd}
							colEnd={colEnd}
							key={`bracket-${elements.length}`}
						>
							<MatchBracketContent
								node={{ treeID: tree.treeID, treeIdx, ...node }}
							/>
						</Bracket>,
					);
				} else if (node && node.type === 'bye') {
					elements.push(
						<Bracket
							treeIdx={treeIdx}
							rowStart={rowStart}
							colStart={colStart}
							rowEnd={rowEnd}
							colEnd={colEnd}
							key={`bracket-${elements.length}`}
						>
							<ByeBracketContent node={node} />
						</Bracket>,
					);
				} else {
					elements.push(
						<Bracket
							treeIdx={treeIdx}
							rowStart={rowStart}
							colStart={colStart}
							rowEnd={rowEnd}
							colEnd={colEnd}
							key={`bracket-${elements.length}`}
						/>,
					);
				}

				rowStart = rowEnd;
				treeIdx++;
			}
		}

		return elements;
	}

	function generateBracketConnectionElements() {
		const elements = [];
		const maxBracketsInRound = N >> 2;
		const baseSVGWidth = 100;
		const baseSVGHeight = 2 * baseSVGWidth;

		for (let round = 2; round <= R; round++) {
			const bracketsInRound = N >> round;
			const rowInc = 1 << (round - 1);
			const colStart = 2 * round - 2;
			const colEnd = colStart + 1;

			let rowStart = 1;
			for (let i = 0; i < bracketsInRound; i++) {
				const rowEnd = rowStart + rowInc;

				const style = {
					gridArea: `${rowStart} / ${colStart} / ${rowEnd} / ${colEnd}`,
				};

				const ratioAdjustedHeight =
					(maxBracketsInRound / bracketsInRound) * baseSVGHeight;

				elements.push(
					<div style={style} key={`connection-${elements.length}`}>
						<svg
							className="h-full w-full stroke-gray-400 stroke-4"
							viewBox={`0 0 ${baseSVGWidth} ${ratioAdjustedHeight}`}
							preserveAspectRatio="none"
						>
							<line
								x1="0"
								y1={`${ratioAdjustedHeight / 4}`}
								x2={`${baseSVGWidth / 2}`}
								y2={`${ratioAdjustedHeight / 4}`}
							/>
							<line
								x1="0"
								y1={`${(ratioAdjustedHeight / 4) * 3}`}
								x2={`${baseSVGWidth / 2}`}
								y2={`${(ratioAdjustedHeight / 4) * 3}`}
							/>
							<line
								x1={`${baseSVGWidth / 2}`}
								y1={`${ratioAdjustedHeight / 4}`}
								x2={`${baseSVGWidth / 2}`}
								y2={`${(ratioAdjustedHeight / 4) * 3}`}
							/>
							<line
								x1={`${baseSVGWidth / 2}`}
								y1={`${ratioAdjustedHeight / 2}`}
								x2={`${baseSVGWidth}`}
								y2={`${ratioAdjustedHeight / 2}`}
							/>
						</svg>
					</div>,
				);

				rowStart = rowEnd;
			}
		}

		return elements;
	}

	return (
		<div style={generateTreeContainerStyle()}>
			{generateBracketElements().map((element) => element)}
			{generateBracketConnectionElements().map((element) => element)}
		</div>
	);
}
