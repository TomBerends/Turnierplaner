import { dbConnection } from '@/lib/db-connection';
import Match from '@/models/match';
import Tree, { TreeDocument } from '@/models/tree';
import TreeNode, { TreeNodeDocument } from '@/models/tree-node';
import { ParticipantDocument } from '@/models/participant';
import mongoose, { Types } from 'mongoose';

export async function createEmptyTree(
	numberOfParticipants: number,
): Promise<TreeDocument> {
	const NUMBER_OF_MATCHES =
		(1 << Math.ceil(Math.log2(numberOfParticipants))) - 1;

	await dbConnection();
	const tree = new Tree({
		nodes: new Array(NUMBER_OF_MATCHES),
	});
	return await tree.save();
}

enum ByeStrategy {
	HighestLK,
	LowestLK,
	Random,
}

type Match =
	| {
			type: 'Match';
			participantA: ParticipantDocument | undefined;
			participantB: ParticipantDocument | undefined;
			treeIdx: number;
	  }
	| {
			type: 'ByeMatch';
			participant: ParticipantDocument | undefined;
			treeIdx: number;
	  };

type Layer = { layerIdx: number; matches: Match[] };

function shuffleArray<T>(array: T[]): void {
	for (let i = array.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[array[i], array[j]] = [array[j], array[i]];
	}
}

export async function genFirstLayer(
	participants: (ParticipantDocument | undefined)[],
	byeStrategy: ByeStrategy = ByeStrategy.HighestLK,
): Promise<Layer> {
	const NUMBER_OF_PARTICIPANTS = participants.length;
	const LAYER_INDEX = Math.ceil(
		Math.log2(Math.ceil(NUMBER_OF_PARTICIPANTS / 2.0)),
	); // starts at 0 for the top layer
	const NUMBER_OF_MATCHES = 1 << LAYER_INDEX; // number of matches in layer
	const NUMBER_OF_BYES = 2 * NUMBER_OF_MATCHES - NUMBER_OF_PARTICIPANTS;
	const TREE_INDEX_START = (1 << LAYER_INDEX) - 1; // the same as number of matches starts at 0

	const layer: Match[] = [];
	const lkList = await Promise.all(
		participants.map(async (participant) => {
			return { participant, lk: (await participant?.lk()) || 100 };
		}),
	);
	const sortedParticipants = lkList
		.sort((a, b) => a.lk - b.lk)
		.map((val) => val.participant);

	let byeIndices: number[];
	switch (byeStrategy) {
		case ByeStrategy.HighestLK:
			byeIndices = Array.from(
				{ length: NUMBER_OF_BYES },
				(_, i) => NUMBER_OF_PARTICIPANTS - NUMBER_OF_BYES + i,
			);
			break;
		case ByeStrategy.LowestLK:
			byeIndices = Array.from({ length: NUMBER_OF_BYES }, (_, i) => i);
			break;
		case ByeStrategy.Random:
			byeIndices = Array.from(
				{ length: NUMBER_OF_PARTICIPANTS },
				(_, i) => i,
			);
			shuffleArray(byeIndices);
			byeIndices = byeIndices.slice(0, NUMBER_OF_BYES);
			break;
	}
	byeIndices.sort((a, b) => b - a);

	let treeIdx = TREE_INDEX_START;
	let nextByeIdx = byeIndices.pop();
	for (let i = 0; i < NUMBER_OF_PARTICIPANTS; ) {
		let aIdx = i;
		while (nextByeIdx !== undefined && aIdx === nextByeIdx) {
			const match: Match = {
				type: 'ByeMatch',
				participant: sortedParticipants[aIdx],
				treeIdx,
			};
			layer.push(match);

			aIdx++;
			treeIdx++;
			nextByeIdx = byeIndices.pop();
		}
		let bIdx = aIdx + 1;
		while (nextByeIdx !== undefined && bIdx === nextByeIdx) {
			const match: Match = {
				type: 'ByeMatch',
				participant: sortedParticipants[bIdx],
				treeIdx,
			};
			layer.push(match);

			bIdx++;
			treeIdx++;
			nextByeIdx = byeIndices.pop();
		}
		if (aIdx < NUMBER_OF_PARTICIPANTS && bIdx < NUMBER_OF_PARTICIPANTS) {
			const match: Match = {
				type: 'Match',
				participantA: sortedParticipants[aIdx],
				participantB: sortedParticipants[bIdx],
				treeIdx,
			};
			layer.push(match);

			treeIdx++;
		}
		i = bIdx + 1;
	}

	return {
		layerIdx: LAYER_INDEX,
		matches: layer,
	};
}

async function clearNode(nodeID: mongoose.Types.ObjectId | null) {
	if (!nodeID) {
		return;
	}

	await dbConnection();

	const node: TreeNodeDocument | null = await TreeNode.findById(nodeID);
	if (!node) {
		return;
	}

	if (node.match) {
		await Match.findByIdAndDelete(node.match);
	}

	await node.deleteOne();
}

export async function clearRevisionedTreeLayers(tree: TreeDocument) {
	await dbConnection();

	const fixedLayerIdx = tree.occupiedHeight - 1; // the fixed layer is the first layer, which got populated; height starts at 1 layerIdx at 0
	const fixedLayerTreeIdxStart = (1 << fixedLayerIdx) - 1; // start inclusive
	const fixedLayerTreeIdxEnd = (1 << (fixedLayerIdx + 1)) - 1; // end exclusive

	for (let i = 0; i < fixedLayerTreeIdxStart; i++) {
		await clearNode(tree.nodes[i]);
		tree.nodes[i] = null;
	}
	for (let i = fixedLayerTreeIdxEnd; i < tree.nodes.length; i++) {
		await clearNode(tree.nodes[i]);
		tree.nodes[i] = null;
	}

	await tree.save();
}

export async function populateFirstLayer(
	tournamentID: Types.ObjectId,
	tree: TreeDocument,
	layer: Layer,
): Promise<TreeDocument> {
	tree.occupiedHeight = layer.layerIdx + 1;

	await dbConnection();

	for (const match of layer.matches) {
		const node =
			(await TreeNode.findById(tree.nodes[match.treeIdx])) ||
			(await new TreeNode({
				tree: tree._id,
				treeIdx: match.treeIdx,
			}).save());
		if (match.type === 'Match') {
			if (node.participant) {
				node.participant = undefined;
			}
			node.match = (
				(await Match.findByIdAndUpdate(node.match, {
					participantA: match.participantA,
					participantB: match.participantB,
				})) ||
				(await new Match({
					tournament: tournamentID,
					participantA: match.participantA,
					participantB: match.participantB,
				}).save())
			)._id;
		} else {
			if (node.match) {
				await Match.findByIdAndDelete(node.match);
				node.match = undefined;
			}
			node.participant = match.participant?._id;
		}
		tree.nodes[match.treeIdx] = (await node.save())._id;
	}

	return tree.save();
}
