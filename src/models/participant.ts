import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';
import User, { UserDocument, UserDTO } from './user';
import ParticipantData, {
	ParticipantDataDocument,
	ParticipantDataDTO,
} from './participant-data';
import { dbConnection } from '@/lib/db-connection';

export interface ParticipantAttributes {
	user?: Types.ObjectId;
	data?: Types.ObjectId;
}

export interface ParticipantDTO {
	user?: UserDTO;
	data?: ParticipantDataDTO;
}

type ParticipantModel = Model<ParticipantAttributes, {}, ParticipantMethods>;

interface ParticipantMethods {
	toDTO: () => Promise<ParticipantDTO | undefined>;
	getUser: () => Promise<UserDocument | undefined>;
	getData: () => Promise<ParticipantDataDocument | undefined>;
	lk: () => Promise<number | undefined>;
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
				data: data.toDTO(),
			};
		}

		return undefined;
	},
);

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

const Participant: ParticipantModel =
	models?.Participant ||
	model<ParticipantAttributes, ParticipantModel>(
		'Participant',
		participantSchema,
	);
export default Participant;
