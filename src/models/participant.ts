import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';
import User, { UserDocument, userDTOSchema } from './user';
import ParticipantData, {
	ParticipantDataDocument,
	participantDataDTOSchema,
} from './participant-data';
import { dbConnection } from '@/lib/db-connection';
import { z } from 'zod';
import zodObjectId from '@/lib/zod-object-id';

export const participantAttributesSchema = z.object({
	_id: z.instanceof(Types.ObjectId),
	user: z.instanceof(Types.ObjectId).optional(),
	data: z.instanceof(Types.ObjectId).optional(),
});

export type ParticipantAttributes = z.infer<typeof participantAttributesSchema>;

export const participantDTOSchema = participantAttributesSchema
	.omit({
		_id: true,
	})
	.extend({
		id: zodObjectId,
		user: userDTOSchema.optional(),
		data: participantDataDTOSchema.optional(),
	});

export type ParticipantDTO = z.infer<typeof participantDTOSchema>;

type ParticipantModel = Model<ParticipantAttributes, {}, ParticipantMethods>;

interface ParticipantMethods {
	getUser: () => Promise<UserDocument | undefined>;
	getData: () => Promise<ParticipantDataDocument | undefined>;
	lk: () => Promise<number | undefined>;
	toDTO: () => Promise<ParticipantDTO | undefined>;
}

export type ParticipantDocument = HydratedDocument<
	ParticipantAttributes,
	ParticipantMethods
>;

const participantSchema: Schema<
	ParticipantAttributes,
	ParticipantModel,
	ParticipantMethods
> = new Schema({
	user: {
		type: Schema.Types.ObjectId,
		ref: 'User',
	},
	data: {
		type: Schema.Types.ObjectId,
		ref: 'ParticipantData',
	},
});

participantSchema.method('getUser', async function (this: ParticipantDocument) {
	await dbConnection();

	return this.user ? User.findById(this.user) : undefined;
});

participantSchema.method('getData', async function (this: ParticipantDocument) {
	await dbConnection();

	return this.data ? ParticipantData.findById(this.data) : undefined;
});

participantSchema.method('lk', async function (this: ParticipantDocument) {
	return (await this.getUser())?.lk || (await this.getData())?.lk;
});

participantSchema.method(
	'toDTO',
	async function (
		this: ParticipantDocument,
	): Promise<ParticipantDTO | undefined> {
		await dbConnection();

		if (this.user) {
			const user: UserDocument | null = await User.findById(this.user);
			if (!user) {
				return undefined;
			}

			return {
				id: this._id.toString(),
				user: user.toDTO(),
			};
		}
		if (this.data) {
			const data: ParticipantDataDocument | null =
				await ParticipantData.findById(this.data);
			if (!data) {
				return undefined;
			}

			return {
				id: this._id.toString(),
				data: data.toDTO(),
			};
		}

		return undefined;
	},
);

const Participant: ParticipantModel =
	models?.Participant ||
	model<ParticipantAttributes, ParticipantModel>(
		'Participant',
		participantSchema,
	);
export default Participant;
