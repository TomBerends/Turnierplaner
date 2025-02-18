import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';
import { ParticipantDocument } from '@/models/participant';

enum ApplicationType {
	ADMIN_ONLY = 'adminOnly',
	LINK_REQUEST = 'linkRequest',
	LINK = 'link',
}

interface ITournament {
	name: string;
	admins: Types.ObjectId[];
	startDate?: Date;
	endDate?: Date;
	city: string;
	postalCode: number;
	street: string;
	maxNumberOfParticipants: number;
	applicationType: ApplicationType;
	participants: Types.ObjectId[];
	participantRequests: Types.ObjectId[];
}

type TournamentModel = Model<ITournament, {}, TournamentMethods>;

interface TournamentMethods {
	leftCapacity: () => number;
	addParticipant: (participant: Types.ObjectId) => void;
}

export type TournamentDocument = HydratedDocument<
	ITournament,
	TournamentMethods
>;

const tournamentSchema: Schema<
	ITournament,
	TournamentModel,
	TournamentMethods
> = new Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
		},
		admins: {
			type: [Schema.Types.ObjectId],
			ref: 'User',
			required: true,
		},
		startDate: {
			type: Date,
		},
		endDate: {
			type: Date,
		},
		maxNumberOfParticipants: {
			type: Number,
			required: true,
			default: 16,
		},
		city: {
			type: String,
		},
		postalCode: {
			type: Number,
		},
		street: {
			type: String,
		},
		applicationType: {
			type: String,
			default: ApplicationType.ADMIN_ONLY,
			required: true,
			enum: ApplicationType,
		},
		participants: {
			type: [Schema.Types.ObjectId],
			ref: 'Participant',
			required: true,
			default: [],
		},
		participantRequests: {
			type: [Schema.Types.ObjectId],
			ref: 'Participant',
			required: true,
			default: [],
		},
	},
	{
		timestamps: true,
	},
);

tournamentSchema.method('leftCapacity', function (this: TournamentDocument):
	| number
	| undefined {
	return this.maxNumberOfParticipants - this.participants.length;
});

tournamentSchema.method(
	'addParticipant',
	function (this: TournamentDocument, participant: Types.ObjectId): void {
		this.participants.push(participant);
	},
);

const Tournament: TournamentModel =
	models.Tournament ||
	model<ITournament, TournamentModel>('Tournament', tournamentSchema);
export default Tournament;
