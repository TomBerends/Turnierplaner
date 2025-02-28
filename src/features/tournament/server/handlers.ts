import { AppHandler } from '@/lib/types';
import * as actions from '@/features/tournament/server/actions';
import Tree, { TreeDocument } from '@/models/tree';
import { dbConnection } from '@/lib/db-connection';
import Tournament, { TournamentDocument } from '@/models/tournament';
import { decodeSession, getSessionCookie } from '@/lib/session';
import User, { UserDocument } from '@/models/user';
import Participant, { ParticipantDocument } from '@/models/participant';
import ParticipantData from '@/models/participant-data';
import {
	clearRevisionedTreeLayers,
	createEmptyTree,
	genFirstLayer,
	populateFirstLayer,
} from '@/features/tournament/server/tree-generation';
import TreeNode from '@/models/tree-node';
import Match from '@/models/match';
import {
	CreateTournament,
	DeleteTournament,
	GetTournament,
	GetTournamentParticipants,
	GetTournamentStatus,
	GetTournamentTree,
	RegisterForTournament,
	StartTournament,
} from '@/features/tournament/server/routes';
import * as Status from '@/lib/http-status-codes';

export const createTournament: AppHandler<CreateTournament> = async (c) => {
	const tournamentAttributes = c.req.valid('json');
	const user = c.get('user');
	const tournament = await actions.createTournament(
		user,
		tournamentAttributes,
	);

	return c.json(
		{
			tournamentID: tournament._id.toString(),
			name: tournament.name,
			admins: tournament.admins.map((id) => id.toString()),
			startData: tournament.startDate,
			endDate: tournament.endDate,
			city: tournament.city,
			postalCode: tournament.postalCode,
			street: tournament.street,
			maxNumberOfParticipants: tournament.maxNumberOfParticipants,
			applicationType: tournament.applicationType,
			participants: tournament.participants.map((id) => id.toString()),
			participantRequests: tournament.participantRequests.map((id) =>
				id.toString(),
			),
			tree: tournament.tree?.toString(),
			locked: tournament.locked,
		},
		Status.OK,
	);
};

export const getTournament: AppHandler<GetTournament> = async (c) => {
	const { tournamentID } = c.req.param();

	const tournament = await actions.getTournament(tournamentID);
	if (!tournament) {
		return c.json(
			{ message: 'Turnier konnte nicht gefunden werden!' },
			Status.NOT_FOUND,
		);
	}

	return c.json(
		{
			tournamentID: tournament._id.toString(),
			name: tournament.name,
			admins: tournament.admins.map((id) => id.toString()),
			startData: tournament.startDate,
			endDate: tournament.endDate,
			city: tournament.city,
			postalCode: tournament.postalCode,
			street: tournament.street,
			maxNumberOfParticipants: tournament.maxNumberOfParticipants,
			applicationType: tournament.applicationType,
			participants: tournament.participants.map((id) => id.toString()),
			participantRequests: tournament.participantRequests.map((id) =>
				id.toString(),
			),
			tree: tournament.tree?.toString(),
			locked: tournament.locked,
		},
		Status.OK,
	);
};

export const getTournamentParticipants: AppHandler<
	GetTournamentParticipants
> = async (c) => {
	const { tournamentID } = c.req.param();

	const participants = await actions.getParticipants(tournamentID);
	if (!participants) {
		return c.json(
			{ message: 'Turnier konnte nicht gefunden werden!' },
			Status.NOT_FOUND,
		);
	}

	return c.json(
		participants.filter((val) => !!val),
		Status.OK,
	);
};

export const getTournamentTree: AppHandler<GetTournamentTree> = async (c) => {
	const { tournamentID } = c.req.param();

	const tree: TreeDocument | null =
		await actions.getTournamentTree(tournamentID);
	if (!tree) {
		return c.json(
			{ message: 'Turnier konnte nicht gefunden werden!' },
			404,
		);
	}

	const processedTree =
		await actions.processTreeDocumentForFrontendConsumption(tree);

	return c.json(processedTree, Status.OK);
};

export const registerForTournament: AppHandler<RegisterForTournament> = async (
	c,
) => {
	const { tournamentID } = c.req.param();
	const { name, lk } = c.req.valid('json');

	await dbConnection();

	const tournament: TournamentDocument | null =
		await Tournament.findById(tournamentID);
	if (!tournament) {
		return c.json(
			{ message: 'Turnier konnte nicht gefunden werden!' },
			404,
		);
	}

	if (tournament.leftCapacity() < 1) {
		return c.json(
			{
				message: 'Maximale Teilnehmeranzahl erreicht!',
			},
			409,
		);
	}

	let participant;

	if (!name) {
		const sessionToken = getSessionCookie(c);

		if (!sessionToken) {
			return c.json({ message: 'Sitzungstoken fehlt!' }, 401);
		}

		const sessionPayload = await decodeSession(sessionToken);
		if (!sessionPayload) {
			return c.json(
				{
					message: 'Sitzung konnte nicht verifiziert werden!',
				},
				401,
			);
		}

		const { userID } = sessionPayload;
		const user: UserDocument | null = await User.findById(userID);
		if (!user) {
			return c.json(
				{ success: false, message: 'Ungültige Sitzungsdaten!' },
				401,
			);
		}

		participant = new Participant({
			user,
		});
		await participant.save();
	} else {
		const participantData = new ParticipantData({ name, lk });
		await participantData.save();

		participant = new Participant({
			data: participantData,
		});
		await participant.save();
	}

	tournament.addParticipant(participant._id);

	const participants: ParticipantDocument[] = [];
	for (let i = 0; i < tournament.participants.length; i++) {
		const participant = await Participant.findById(
			tournament.participants[i],
		);
		if (!participant) {
			continue;
		}
		participants.push(participant);
	}

	const firstLayer = await genFirstLayer(participants);

	const tree =
		(await Tree.findById(tournament.tree)) ||
		(await createEmptyTree(tournament.maxNumberOfParticipants));
	await populateFirstLayer(tree, firstLayer);
	await clearRevisionedTreeLayers(tree);

	await tournament.save();

	return c.json({}, Status.OK);
};

export const startTournament: AppHandler<StartTournament> = async (c) => {
	const { tournamentID } = c.req.param();

	await dbConnection();

	const tournament = await Tournament.findById(tournamentID);
	if (!tournament) {
		return c.json(
			{ message: 'Turnier konnte nicht gefunden werden!' },
			404,
		);
	}

	tournament.locked = true;

	const tree = await Tree.findById(tournament.tree);
	if (!tree) {
		return c.json(
			{ message: 'Turnierbaum konnte nicht gefunden werden!' },
			404,
		);
	}

	const fixedLayerIdx = tree.occupiedHeight - 1; // the fixed layer is the first layer, which got populated; height starts at 1 layerIdx at 0
	const fixedLayerTreeIdxStart = (1 << fixedLayerIdx) - 1; // start inclusive
	const fixedLayerTreeIdxEnd = (1 << (fixedLayerIdx + 1)) - 1; // end exclusive

	for (let i = fixedLayerTreeIdxStart; i < fixedLayerTreeIdxEnd; i++) {
		console.log(i);
		const node = await TreeNode.findById(tree.nodes[i]);
		console.log(node);
		if (!node) {
			continue;
		}

		if (!node.participant) {
			continue;
		}

		const normalizedLayerIdx = i - fixedLayerTreeIdxStart; // idx respective to layer
		const parentLayerTreeIdxStart = (1 << (fixedLayerIdx - 1)) - 1;
		const parentIdx =
			parentLayerTreeIdxStart + Math.floor(normalizedLayerIdx / 2);
		console.log(parentIdx);

		const parentNode =
			(await TreeNode.findById(tree.nodes[parentIdx])) ||
			new TreeNode({
				tree: tree._id,
				treeIdx: parentIdx,
			});
		console.log(parentNode);
		tree.nodes[parentIdx] = parentNode._id;
		if (parentNode.participant) {
			const parentMatch = new Match({
				participantA: parentNode.participant,
				participantB: node.participant,
			});
			parentNode.participant = undefined;
			parentNode.match = parentMatch._id;
			await parentMatch.save();
		} else {
			parentNode.participant = node.participant;
		}
		await parentNode.save();
	}
	await tree.save();
	await tournament.save();

	return c.json({}, Status.OK);
};

export const getTournamentStatus: AppHandler<GetTournamentStatus> = async (
	c,
) => {
	const { tournamentID } = c.req.param();
	const tournament = await Tournament.findById(tournamentID);

	if (!tournament) {
		return c.json(
			{ message: 'Turnier konnte nicht gefunden werden!' },
			404,
		);
	}

	return c.json({ isLocked: tournament.locked }, Status.OK);
};

export const deleteTournament: AppHandler<DeleteTournament> = async (c) => {
	try {
		const user = c.get('user');
		const { tournamentID } = c.req.param();

		await actions.deleteTournament(tournamentID, user);
		return c.json({}, Status.OK);
	} catch (error) {
		return c.json(
			{
				message: error instanceof Error ? error.message : 'Fehler',
			},
			404,
		);
	}
};

export default {
	createTournament,
	getTournament,
	getTournamentParticipants,
	getTournamentTree,
	registerForTournament,
	startTournament,
	getTournamentStatus,
	deleteTournament,
} as const;
