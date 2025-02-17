import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';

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
	maxNumberOfParticipants?: number;
	applicationType: ApplicationType;
}

type TournamentModel = Model<ITournament>;

export type TournamentDocument = HydratedDocument<ITournament>;

const tournamentSchema: Schema<ITournament, TournamentModel> = new Schema(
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
	},
	{
		timestamps: true,
	},
);

const Tournament: TournamentModel =
	models.Tournament ||
	model<ITournament, TournamentModel>('Tournament', tournamentSchema);
export default Tournament;
