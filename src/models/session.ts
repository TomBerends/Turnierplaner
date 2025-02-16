import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';

interface ISession {
	token: string;
	user: Types.ObjectId;
	expirationDate: Date;
}

type SessionModel = Model<ISession>;

export type SessionDocument = HydratedDocument<ISession>;

const sessionSchema: Schema<ISession, SessionModel> = new Schema(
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
	models.Session || model<ISession, SessionModel>('Session', sessionSchema);
export default Session;
