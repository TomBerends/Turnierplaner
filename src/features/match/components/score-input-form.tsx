import { useSubmitScore } from '@/features/match/api/use-submit-score';
import { SyntheticEvent } from 'react';

// @ts-expect-error asdasd
export function ScoreInputForm({ node }) {
	const { mutate: submitScore } = useSubmitScore();

	const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
		e.preventDefault();

		const form = e.currentTarget;
		const formElements = form.elements as typeof form.elements & {
			wonSetsA: { value: string };
			wonSetsB: { value: string };
		};

		submitScore({
			json: {
				treeID: node.treeID,
				treeIdx: node.treeIdx,
				wonSetsA: parseInt(formElements.wonSetsA.value),
				wonSetsB: parseInt(formElements.wonSetsB.value),
			},
			param: {
				matchID: node.matchID,
			},
		});
	};

	return (
		<form className="space-x-1 flex items-center" onSubmit={handleSubmit}>
			<label
				htmlFor={`${node.matchID}-wonSetsA`}
				className="invisible hidden"
			>
				Anzahl gewonnener Sätze von Spieler {node.participantA.name}
			</label>
			<input
				type="number"
				id={`${node.matchID}-wonSetsA`}
				name="wonSetsA"
				className={`w-10 text-center border border-gray-300 rounded p-1 [&::-webkit-inner-spin-button]:hidden 
         [&::-webkit-outer-spin-button]:hidden`}
				placeholder="0"
			/>
			<span className="font-bold">:</span>
			<label
				htmlFor={`${node.matchID}-wonSetsB`}
				className="invisible hidden"
			>
				Anzahl gewonnener Sätze von Spieler {node.participantB.name}
			</label>
			<input
				type="number"
				id={`${node.matchID}-wonSetsB`}
				name="wonSetsB"
				className={`w-10 text-center border border-gray-300 rounded p-1 [&::-webkit-inner-spin-button]:hidden 
         [&::-webkit-outer-spin-button]:hidden`}
				placeholder="0"
			/>
			<button type="submit" className="invisible hidden">
				Neue Punktzahl bestätigen
			</button>
		</form>
	);
}
