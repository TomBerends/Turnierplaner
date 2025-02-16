import { Schema, Model, models, model, HydratedDocument } from 'mongoose';

interface IParticipantData {
	name: string;
	lk?: number;
}

type ParticipantDataModel = Model<IParticipantData>;

export type ParticipantDataDocument = HydratedDocument<IParticipantData>;

const participantDataSchema: Schema<IParticipantData, ParticipantDataModel> =
	new Schema({
		name: {
			type: String,
			required: true,
			trim: true,
		},
		lk: {
			type: Number,
		},
	});

const ParticipantData: ParticipantDataModel =
	models.ParticipantData ||
	model<IParticipantData, ParticipantDataModel>(
		'ParticipantData',
		participantDataSchema,
	);
export default ParticipantData;
