import { Hono } from 'hono';
import Match, { MatchDocument } from '@/models/match';
import { dbConnection } from '@/lib/db-connection';
import { zValidator } from '@hono/zod-validator';
import { patchMatchSchema } from '@/features/match/schemas';
import Tree from '@/models/tree';
import TreeNode from '@/models/tree-node';

const app = new Hono().patch(
	'/:matchID',
	zValidator('json', patchMatchSchema),
	async (c) => {
		const { matchID } = c.req.param();
		const { treeID, treeIdx, ...updatedScores } = c.req.valid('json');

		await dbConnection();

		const match: MatchDocument | null = await Match.findByIdAndUpdate(
			matchID,
			updatedScores,
			{ returnDocument: 'after' },
		);
		if (!match) {
			return c.json({ message: 'Invalid matchID' }, 404);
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
			const AFFECTED_LAYER_TREE_INDEX_START =
				(1 << AFFECTED_LAYER_INDEX) - 1;
			const affectedNodeTreeIdx =
				AFFECTED_LAYER_TREE_INDEX_START +
				Math.floor(NORMALIZED_TREE_INDEX / 2);

			const tree = await Tree.findById(treeID);
			if (!tree) {
				return c.json({ message: 'Invalid treeID' }, 400);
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

		return c.json({ success: true });
	},
);

export default app;
