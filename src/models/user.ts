import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';
import { createSalt, createSaltedHash } from '@/lib/auth';
import { z } from '@hono/zod-openapi';
import zodObjectId from '@/lib/zod-object-id';

export const userAttributesSchema = z.object({
	_id: z.instanceof(Types.ObjectId),
	email: z.string().trim().email(),
	username: z.string().trim().min(1).max(127),
	firstName: z.string().trim().min(1).max(127).optional(),
	lastName: z.string().trim().min(1).max(127).optional(),
	avatarSrc: z.string().optional(),
	avatarData: z.instanceof(Types.Buffer).optional(),
	lk: z.number().int().min(1).max(25).optional(),
	hash: z.string(),
	salt: z.string(),
	createdAt: z.date(),
	updatedAt: z.date().optional(),
});

export type UserAttributes = z.infer<typeof userAttributesSchema>;

export const userDTOSchema = userAttributesSchema
	.omit({
		_id: true,
		avatarSrc: true,
		avatarData: true,
		hash: true,
		salt: true,
	})
	.extend({
		id: zodObjectId,
	});

export type UserDTO = z.infer<typeof userDTOSchema>;

type UserModel = Model<UserAttributes, {}, UserMethods, UserVirtuals>;

interface UserMethods {
	setPassword: (password: string) => void;
	isPasswordValid: (password: string) => boolean;
	toDTO: () => UserDTO;
}

interface UserVirtuals {
	fullName: string;
}

export type UserDocument = HydratedDocument<
	UserAttributes,
	UserMethods & UserVirtuals
>;

const userSchema: Schema<
	UserAttributes,
	UserModel,
	UserMethods,
	{},
	UserVirtuals
> = new Schema(
	{
		email: {
			type: String,
			unique: true,
			required: true,
			lowercase: true,
			trim: true,
		},
		username: {
			type: String,
			required: true,
			trim: true,
		},
		firstName: {
			type: String,
			lowercase: true,
			trim: true,
		},
		lastName: {
			type: String,
			lowercase: true,
			trim: true,
		},
		avatarSrc: {
			type: String,
			trim: true,
		},
		avatarData: {
			data: Buffer,
			contentType: String,
		},
		lk: {
			type: Number,
		},
		hash: {
			type: String,
			required: true,
		},
		salt: {
			type: String,
			required: true,
		},
	},
	{
		timestamps: true,
	},
);

userSchema.method(
	'setPassword',
	function (this: UserDocument, password: string): void {
		this.salt = createSalt();
		this.hash = createSaltedHash(password, this.salt);
	},
);

userSchema.method(
	'isPasswordValid',
	function (this: UserDocument, password: string): boolean {
		return this.hash === createSaltedHash(password, this.salt);
	},
);

userSchema.virtual('fullName', function (this: UserDocument) {
	if (this.firstName && this.lastName) {
		return `${this.firstName} ${this.lastName}`;
	}
	if (this.firstName) {
		return this.firstName;
	}
	return this.username;
});

userSchema.method('toDTO', function (this: UserDocument): UserDTO {
	return {
		id: this._id.toString(),
		email: this.email,
		username: this.username,
		firstName: this.firstName,
		lastName: this.lastName,
		lk: this.lk,
		createdAt: this.createdAt,
		updatedAt: this.updatedAt,
	};
});

const User: UserModel =
	models?.User || model<UserAttributes, UserModel>('User', userSchema);

export default User;
