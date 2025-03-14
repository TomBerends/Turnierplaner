import { dbConnection } from '@/lib/db-connection';
import Participant, { ParticipantDocument } from '@/models/participant';
import { UserDocument } from '@/models/user';
import { createEmptyTree } from '@/features/tournament/server/tree-generation';
import Tournament, {
	TournamentDocument,
	TournamentAttributes,
} from '@/models/tournament';
import Tree, { TreeDocument } from '@/models/tree';
import mongoose from 'mongoose';
import TreeNode, { TreeNodeDocument } from '@/models/tree-node';
import User from '@/models/user';
import ParticipantData from '@/models/participant-data';
import Match from '@/models/match';

export async function getTournament(tournamentID: string) {
	await dbConnection();

	return Tournament.findById(tournamentID);
}

export async function getTournamentTree(
	tournamentID: string,
): Promise<TreeDocument | null> {
	await dbConnection();

	const tournament: TournamentDocument | null =
		await Tournament.findById(tournamentID);
	if (!tournament) {
		return null;
	}

	return Tree.findById(tournament.tree);
}

async function processParticipantForFrontendConsumption(
	participantID: mongoose.Types.ObjectId,
) {
	await dbConnection();

	const participant = await Participant.findById(participantID);
	if (!participant) {
		return undefined; // erroneous data TODO
	}

	if (participant.user) {
		const user = await User.findById(participant.user);
		if (!user) {
			return undefined; // erroneous data TODO
		}

		return {
			userID: participant.user.toString(),
			name: user.username,
			lk: user.lk,
		};
	} else if (participant.data) {
		const participantData = await ParticipantData.findById(
			participant.data,
		);
		if (!participantData) {
			return undefined; // erroneous data TODO
		}

		return {
			userID: null,
			name: participantData.name,
			lk: participantData.lk,
		};
	}

	return undefined; // erroneous data TODo
}

async function processMatchForFrontendConsumption(
	matchID: mongoose.Types.ObjectId,
) {
	await dbConnection();

	const match = await Match.findById(matchID);
	if (!match) {
		return undefined; // erroneous data TODO
	}

	if (!match.participantA || !match.participantB) {
		return undefined; // erroneous data TODO
	}

	return {
		matchID: matchID.toString(),
		participantA: await processParticipantForFrontendConsumption(
			match.participantA,
		),
		participantB: await processParticipantForFrontendConsumption(
			match.participantB,
		),
		wonSetsA: match.wonSetsA,
		wonSetsB: match.wonSetsB,
	};
}

async function processTreeNodeForFrontendConsumption(
	nodeID: mongoose.Types.ObjectId | null,
) {
	if (!nodeID) {
		return null;
	}

	await dbConnection();
	const node: TreeNodeDocument | null = await TreeNode.findById(nodeID);
	if (!node) {
		return undefined; // erroneous data TODO
	}

	if (node.match) {
		return {
			type: 'match',
			...(await processMatchForFrontendConsumption(node.match)),
		};
	} else if (node.participant) {
		return {
			type: 'bye',
			participant: await processParticipantForFrontendConsumption(
				node.participant,
			),
		};
	}

	return undefined; // erroneous data TODO
}

export async function processTreeDocumentForFrontendConsumption(
	tree: TreeDocument,
) {
	const firstUnoccupiedIdx = (1 << tree.occupiedHeight) - 1;
	const nodes = await Promise.all(
		tree.nodes
			.toSpliced(firstUnoccupiedIdx, Infinity)
			.map(processTreeNodeForFrontendConsumption),
	);

	return {
		treeID: tree._id.toString(),
		nodes,
	};
}

export async function getParticipants(tournamentID: string) {
	const tournament = await getTournament(tournamentID);
	if (!tournament) {
		return undefined;
	}

	return Promise.all(
		tournament.participants.map(async (participantID) => {
			await dbConnection();
			const participant: ParticipantDocument | null =
				await Participant.findById(participantID);
			if (!participant) {
				return undefined;
			}

			return participant.toDTO();
		}),
	);
}

export async function getRequests(tournamentID: string) {
	const tournament = await getTournament(tournamentID);
	if (!tournament) {
		return undefined;
	}

	return Promise.all(
		tournament.participantRequests.map(async (participantID) => {
			await dbConnection();
			const participant: ParticipantDocument | null =
				await Participant.findById(participantID);
			if (!participant) {
				return undefined;
			}

			return participant.toDTO();
		}),
	);
}

export async function deleteTournament(
	tournamentId: string,
	user: UserDocument,
) {
	await dbConnection();

	const tournament = await Tournament.findById(tournamentId);
	if (!tournament) {
		throw new Error('Turnier nicht gefunden');
	}

	if (!tournament.admins.includes(user._id)) {
		throw new Error('Nicht autorisiert, dieses Turnier zu löschen');
	}

	await Tournament.findByIdAndDelete(tournamentId);
}

export async function createTournament(
	owner: UserDocument,
	tournamentAttributes: Omit<
		TournamentAttributes,
		'admins' | 'participants' | 'participantRequests' | 'locked'
	>,
) {
	const tournament = new Tournament({
		admins: [owner],
		...tournamentAttributes,
	});

	await dbConnection();
	tournament.tree = (
		await createEmptyTree(tournament.maxNumberOfParticipants)
	)._id;
	return await tournament.save();
}

export async function lockTournament(tournamentId: string) {
	await dbConnection();

	const tournament = await Tournament.findById(tournamentId);
	if (!tournament) {
		throw new Error('Turnier nicht gefunden');
	}

	tournament.locked = true;
	await tournament.save();

	return tournament;
}
