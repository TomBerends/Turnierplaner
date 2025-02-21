import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';

export interface SessionAttributes {
	token: string;
	user: Types.ObjectId;
	expirationDate: Date;
}

type SessionModel = Model<SessionAttributes>;

export type SessionDocument = HydratedDocument<SessionAttributes>;

const sessionSchema: Schema<SessionAttributes, SessionModel> = new Schema(
	{
		token: {
			type: String,
		},
		user: {
			type: Schema.Types.ObjectId,
			ref: 'User',
			required: true,
		},
		expirationDate: {
			type: Date,
			required: true,
		},
	},
	{
		timestamps: true,
	},
);

const Session: SessionModel =
	models?.Session ||
	model<SessionAttributes, SessionModel>('Session', sessionSchema);
export default Session;
