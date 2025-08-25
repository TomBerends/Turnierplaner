import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';
import { z } from '@hono/zod-openapi';
import zodObjectId from '@/lib/zod-object-id';

export const sessionAttributesSchema = z.object({
	_id: z.instanceof(Types.ObjectId),
	token: z.string(),
	user: z.instanceof(Types.ObjectId),
	expirationDate: z.date(),
	createdAt: z.date(),
	updatedAt: z.date().optional(),
});

export type SessionAttributes = z.infer<typeof sessionAttributesSchema>;

export const sessionDTOSchema = sessionAttributesSchema
	.omit({
		_id: true,
	})
	.extend({
		id: zodObjectId,
		user: zodObjectId,
	});

export type SessionDTO = z.infer<typeof sessionDTOSchema>;

type SessionModel = Model<SessionAttributes, {}, SessionMethods>;

interface SessionMethods {
	toDTO: () => SessionDTO;
}

export type SessionDocument = HydratedDocument<
	SessionAttributes,
	SessionMethods
>;

const sessionSchema: Schema<SessionAttributes, SessionModel, SessionMethods> =
	new Schema(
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

sessionSchema.method('toDTO', function (this: SessionDocument): SessionDTO {
	return {
		id: this._id.toString(),
		token: this.token,
		user: this.user.toString(),
		expirationDate: this.expirationDate,
		createdAt: this.createdAt,
		updatedAt: this.updatedAt,
	};
});

const Session: SessionModel =
	models?.Session ||
	model<SessionAttributes, SessionModel>('Session', sessionSchema);
export default Session;
