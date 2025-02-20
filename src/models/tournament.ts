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

interface TournamentAttributes {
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

export interface TournamentDTO {
	_id: string;
	name: string;
	admins: string[];
	startDate?: Date;
	endDate?: Date;
	city: string;
	postalCode: number;
	street: string;
	maxNumberOfParticipants: number;
	applicationType: string;
	participants: string[];
	participantRequests: string[];
}

type TournamentModel = Model<TournamentAttributes, {}, TournamentMethods>;

interface TournamentMethods {
	leftCapacity: () => number;
	addParticipant: (participant: Types.ObjectId) => void;
	toDTO: () => TournamentDTO;
}

export type TournamentDocument = HydratedDocument<
	TournamentAttributes,
	TournamentMethods
>;

const tournamentSchema: Schema<
	TournamentAttributes,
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

tournamentSchema.method(
	'toDTO',
	function (this: TournamentDocument): TournamentDTO {
		return {
			_id: this._id.toString(),
			name: this.name,
			admins: this.admins.map((id) => id.toString()),
			startDate: this.startDate,
			endDate: this.endDate,
			city: this.city,
			postalCode: this.postalCode,
			street: this.street,
			maxNumberOfParticipants: this.maxNumberOfParticipants,
			applicationType: this.applicationType.toString(),
			participants: this.participants.map((id) => id.toString()),
			participantRequests: this.participantRequests.map((id) =>
				id.toString(),
			),
		};
	},
);

const Tournament: TournamentModel =
	models.Tournament ||
	model<TournamentAttributes, TournamentModel>(
		'Tournament',
		tournamentSchema,
	);
export default Tournament;
