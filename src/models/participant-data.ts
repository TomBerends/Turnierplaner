import { Schema, Model, models, model, HydratedDocument } from 'mongoose';

interface IParticipantData {
	name: string;
	lk?: number;
}

export interface ParticipantDataDTO {
	_id: string;
	name: string;
	lk?: number;
}

type ParticipantDataModel = Model<IParticipantData, {}, ParticipantDataMethods>;

interface ParticipantDataMethods {
	toDTO: () => ParticipantDataDTO;
}

export type ParticipantDataDocument = HydratedDocument<
	IParticipantData,
	ParticipantDataMethods
>;

const participantDataSchema: Schema<
	IParticipantData,
	ParticipantDataModel,
	ParticipantDataMethods
> = new Schema({
	name: {
		type: String,
		required: true,
		trim: true,
	},
	lk: {
		type: Number,
	},
});

participantDataSchema.method(
	'toDTO',
	function (this: ParticipantDataDocument): ParticipantDataDTO {
		return {
			_id: this._id.toString(),
			name: this.name,
			lk: this.lk,
		};
	},
);
const ParticipantData: ParticipantDataModel =
	models.ParticipantData ||
	model<IParticipantData, ParticipantDataModel>(
		'ParticipantData',
		participantDataSchema,
	);
export default ParticipantData;
