import { ApplicationType } from '@/models/attributes/application-type';
import { AppHandler } from '@/lib/types';
import * as actions from '@/features/tournament/server/actions';
import Tree, { TreeDocument } from '@/models/tree';
import { dbConnection } from '@/lib/db-connection';
import Tournament, { TournamentDocument } from '@/models/tournament';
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
	AcceptTournamentRequest,
	CreateTournament,
	DeleteTournament,
	GetTournament,
	GetTournamentParticipants,
	GetTournamentRequests,
	GetTournamentStatus,
	GetTournamentTree,
	RegisterForTournament,
	RejectTournamentRequest,
	RemoveParticipant,
	StartTournament,
} from '@/features/tournament/server/routes';
import * as Status from '@/lib/http-status-codes';
import { Types } from 'mongoose';

export const createTournament: AppHandler<CreateTournament> = async (c) => {
	const tournamentAttributes = c.req.valid('json');
	const user = c.get('user');
	const tournament = await actions.createTournament(
		user,
		tournamentAttributes,
	);

	return c.json(await tournament.toDTO(), Status.OK);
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

	return c.json(await tournament.toDTO(), Status.OK);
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

export const getTournamentRequests: AppHandler<GetTournamentRequests> = async (
	c,
) => {
	const { tournamentID } = c.req.param();

	const requests = await actions.getRequests(tournamentID);
	if (!requests) {
		return c.json(
			{ message: 'Turnier konnte nichte gefunden werden!' },
			Status.NOT_FOUND,
		);
	}

	return c.json(
		requests.filter((val) => !!val),
		Status.OK,
	);
};

export const acceptTournamentRequest: AppHandler<
	AcceptTournamentRequest
> = async (c) => {
	const { tournamentID, requestID } = c.req.param();

	const tournament = await Tournament.findById(tournamentID);
	if (!tournament) {
		return c.json(
			{ message: 'Turnier konnte nicht gefunden werden!' },
			Status.NOT_FOUND,
		);
	}

	const user = c.get('user');
	if (!tournament.admins.includes(user._id)) {
		return c.json(
			{ message: 'Fehlende Berechtigung, um die Anfrage anzunehmen!' },
			Status.FORBIDDEN,
		);
	}

	const requestIdx = tournament.participantRequests
		.map((id) => id.toString())
		.indexOf(requestID);
	if (requestIdx < 0) {
		return c.json(
			{ message: 'Anfrage konnte nicht gefunden werden!' },
			Status.NOT_FOUND,
		);
	}

	if (tournament.leftCapacity() <= 0) {
		return c.json(
			{ message: 'Turnier hat die maximale Teilnehmeranzahl erreicht!' },
			Status.CONFLICT,
		);
	}

	const request = tournament.participantRequests.splice(requestIdx, 1)[0];
	tournament.addParticipant(request);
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
	await populateFirstLayer(tournament._id, tree, firstLayer);
	await clearRevisionedTreeLayers(tree);
	await tournament.save();

	return c.json({ message: 'Anfrage erfolgreich angenommen!' }, Status.OK);
};

export const rejectTournamentRequest: AppHandler<
	RejectTournamentRequest
> = async (c) => {
	const { tournamentID, requestID } = c.req.param();

	const tournament = await Tournament.findById(tournamentID);
	if (!tournament) {
		return c.json(
			{ message: 'Turnier konnte nicht gefunden werden!' },
			Status.NOT_FOUND,
		);
	}

	const user = c.get('user');
	if (!tournament.admins.includes(user._id)) {
		return c.json(
			{ message: 'Fehlende Berechtigung, um die Anfrage abzulehnen!' },
			Status.FORBIDDEN,
		);
	}

	const requestIdx = tournament.participantRequests
		.map((id) => id.toString())
		.indexOf(requestID);
	if (requestIdx < 0) {
		return c.json(
			{ message: 'Anfrage konnte nicht gefunden werden!' },
			Status.NOT_FOUND,
		);
	}

	tournament.participantRequests.splice(requestIdx, 1);
	await tournament.save();

	return c.json({ message: 'Anfrage erfolgreich abgelehnt!' }, Status.OK);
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
	const user = c.get('user');

	await dbConnection();

	const tournament: TournamentDocument | null =
		await Tournament.findById(tournamentID);
	if (!tournament) {
		return c.json(
			{ message: 'Turnier konnte nicht gefunden werden!' },
			404,
		);
	}

	if (tournament.applicationType === ApplicationType.ADMIN_ONLY) {
		if (!user) {
			return c.json(
				{
					message:
						'Unzureichende Berechtigung, um Teilnehmer bei dem Turnier anzumelden!',
				},
				Status.UNAUTHORIZED,
			);
		}
		if (!tournament.admins.includes(user._id)) {
			return c.json(
				{
					message:
						'Unzureichende Berechtigung, um Teilnehmer bei dem Turnier anzumelden!',
				},
				Status.FORBIDDEN,
			);
		}
	}

	if (tournament.locked) {
		return c.json(
			{ message: 'Turnier bereits gestartet!' },
			Status.CONFLICT,
		);
	}

	if (tournament.leftCapacity() < 1) {
		return c.json(
			{
				message: 'Maximale Teilnehmeranzahl erreicht!',
			},
			Status.CONFLICT,
		);
	}

	let participant;

	if (!name) {
		if (!user) {
			return c.json(
				{
					message: 'Ungültige Nutzerdaten!',
				},
				Status.UNAUTHORIZED,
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

	if (tournament.applicationType === ApplicationType.LINK_REQUEST) {
		tournament.addRequest(participant._id);
	} else {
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
		await populateFirstLayer(tournament._id, tree, firstLayer);
		await clearRevisionedTreeLayers(tree);
	}

	await tournament.save();

	return c.json({}, Status.OK);
};

export const removeParticipant: AppHandler<RemoveParticipant> = async (c) => {
	const { tournamentID, participantID } = c.req.param();

	await dbConnection();

	const tournament = await Tournament.findById(tournamentID);
	if (!tournament) {
		return c.json(
			{ message: 'Turnier konnte nicht gefunden werden!' },
			Status.NOT_FOUND,
		);
	}
	if (!tournament.admins.includes(c.get('user')._id)) {
		return c.json(
			{
				message:
					'Unzureichende Berechtigung, um Teilnehmer zu entfernen!',
			},
			Status.FORBIDDEN,
		);
	}
	if (tournament.locked) {
		return c.json(
			{ message: 'Turnier bereits gestartet!' },
			Status.CONFLICT,
		);
	}

	let participantFound;
	const participants: ParticipantDocument[] = [];
	for (let i = 0; i < tournament.participants.length; i++) {
		if (participantID === tournament.participants[i].toString()) {
			participantFound = true;
			continue;
		}
		const participant = await Participant.findById(
			tournament.participants[i],
		);
		if (!participant) {
			continue;
		}
		participants.push(participant);
	}
	if (!participantFound) {
		return c.json(
			{ message: 'Teilnehmer konnte nicht gefunden werden!' },
			Status.NOT_FOUND,
		);
	}
	tournament.participants = participants.map(
		(participant) => participant._id,
	);

	const firstLayer = await genFirstLayer(participants);

	const tree =
		(await Tree.findById(tournament.tree)) ||
		(await createEmptyTree(tournament.maxNumberOfParticipants));
	await populateFirstLayer(tournament._id, tree, firstLayer);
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
		const node = await TreeNode.findById(tree.nodes[i]);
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

		const parentNode =
			(await TreeNode.findById(tree.nodes[parentIdx])) ||
			new TreeNode({
				tree: tree._id,
				treeIdx: parentIdx,
			});
		tree.nodes[parentIdx] = parentNode._id;
		if (parentNode.participant) {
			const parentMatch = new Match({
				tournament: new Types.ObjectId(tournamentID),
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
	getTournamentRequests,
	acceptTournamentRequest,
	rejectTournamentRequest,
	getTournamentTree,
	registerForTournament,
	removeParticipant,
	startTournament,
	getTournamentStatus,
	deleteTournament,
} as const;
