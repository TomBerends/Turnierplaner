import {
	Schema,
	Model,
	models,
	model,
	HydratedDocument,
	Types,
} from 'mongoose';
import { z } from 'zod';
import zodObjectId from '@/lib/zod-object-id';

export const participantDataAttributesSchema = z.object({
	_id: z.instanceof(Types.ObjectId),
	name: z.string(),
	lk: z.number().int().min(1).max(25).optional(),
});

export type ParticipantDataAttributes = z.infer<
	typeof participantDataAttributesSchema
>;

export const participantDataDTOSchema = participantDataAttributesSchema
	.omit({
		_id: true,
	})
	.extend({
		id: zodObjectId,
	});

export type ParticipantDataDTO = z.infer<typeof participantDataDTOSchema>;

type ParticipantDataModel = Model<
	ParticipantDataAttributes,
	{},
	ParticipantDataMethods
>;

interface ParticipantDataMethods {
	toDTO: () => ParticipantDataDTO;
}

export type ParticipantDataDocument = HydratedDocument<
	ParticipantDataAttributes,
	ParticipantDataMethods
>;

const participantDataSchema: Schema<
	ParticipantDataAttributes,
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
			id: this._id.toString(),
			name: this.name,
			lk: this.lk,
		};
	},
);

const ParticipantData: ParticipantDataModel =
	models?.ParticipantData ||
	model<ParticipantDataAttributes, ParticipantDataModel>(
		'ParticipantData',
		participantDataSchema,
	);
export default ParticipantData;
