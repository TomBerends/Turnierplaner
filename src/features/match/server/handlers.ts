import { dbConnection } from '@/lib/db-connection';
import Match, { MatchDocument } from '@/models/match';
import * as Status from '@/lib/http-status-codes';
import Tree from '@/models/tree';
import TreeNode from '@/models/tree-node';
import { AppHandler } from '@/lib/types';
import { PatchMatch } from './routes';
import Tournament from '@/models/tournament';

export const patchMatch: AppHandler<PatchMatch> = async (c) => {
	const { matchID } = c.req.param();
	const { treeID, treeIdx, ...updatedScores } = c.req.valid('json');

	await dbConnection();

	const match: MatchDocument | null = await Match.findByIdAndUpdate(
		matchID,
		updatedScores,
		{ returnDocument: 'after' },
	);
	if (!match) {
		return c.json(
			{ message: 'Match konnte nicht gefunden werden!' },
			Status.NOT_FOUND,
		);
	}

	const LAYER_INDEX = Math.floor(Math.log2(treeIdx + 1));
	let winner;
	if (match.wonSetsA === 2) {
		winner = match.participantA;
	}
	if (match.wonSetsB === 2) {
		winner = match.participantB;
	}

	if (winner && LAYER_INDEX >= 1) {
		const LAYER_TREE_INDEX_START = (1 << LAYER_INDEX) - 1;
		const NORMALIZED_TREE_INDEX = treeIdx - LAYER_TREE_INDEX_START; // idx respective to layer
		const AFFECTED_LAYER_INDEX = LAYER_INDEX - 1;
		const AFFECTED_LAYER_TREE_INDEX_START = (1 << AFFECTED_LAYER_INDEX) - 1;
		const affectedNodeTreeIdx =
			AFFECTED_LAYER_TREE_INDEX_START +
			Math.floor(NORMALIZED_TREE_INDEX / 2);

		const tree = await Tree.findById(treeID);
		if (!tree) {
			return c.json(
				{ message: 'Turnierbaum konnte nicht gefunden werden!' },
				Status.NOT_FOUND,
			);
		}

		const affectedNode =
			(await TreeNode.findById(tree.nodes[affectedNodeTreeIdx])) ||
			new TreeNode({
				tree: treeID,
				treeIdx: affectedNodeTreeIdx,
			});
		tree.nodes[affectedNodeTreeIdx] = affectedNode._id;

		if (affectedNode.participant) {
			const affectedMatch = new Match({
				tournament: match.tournament,
				participantA: affectedNode.participant,
				participantB: winner,
			});
			affectedNode.participant = undefined;
			affectedNode.match = affectedMatch._id;
			await affectedMatch.save();
		} else {
			affectedNode.participant = winner;
		}
		await affectedNode.save();
		await tree.save();
	}
	if (winner && treeIdx === 0) {
		const tournament = await Tournament.findById(match.tournament);
		if (tournament) {
			tournament.winner = winner;
			await tournament.save();
		}
	}

	return c.json({}, Status.OK);
};

export default { patchMatch } as const;
