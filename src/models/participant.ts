import { Schema, Model, model, Types, HydratedDocument } from 'mongoose';

interface IParticipant {
	user?: Types.ObjectId;
	data?: Types.ObjectId;
}

type ParticipantModel = Model<IParticipant>;

export type ParticipantDocument = HydratedDocument<IParticipant>;

const participantSchema: Schema<IParticipant, ParticipantModel> = new Schema({
	user: {
		type: Schema.Types.ObjectId,
		ref: 'User',
	},
	data: {
		type: Schema.Types.ObjectId,
		ref: 'ParticipantData',
	},
});

const Participant: ParticipantModel = model<IParticipant, ParticipantModel>(
	'Participant',
	participantSchema,
);
export default Participant;
