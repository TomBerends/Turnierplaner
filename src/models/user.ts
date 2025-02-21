import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';
import { createSalt, createSaltedHash } from '@/lib/auth';

export interface UserAttributes {
	email: string;
	username: string;
	firstName?: string;
	lastName?: string;
	avatarSrc?: string;
	avatarData?: Types.Buffer;
	lk?: number;
	hash: string;
	salt: string;
}

export interface UserDTO {
	_id: string;
	email: string;
	username: string;
	firstName?: string;
	lastName?: string;
	avatarSrc?: string;
	avatarData?: string;
	lk?: number;
	hash: string;
	salt: string;
}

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
		_id: this._id.toString(),
		email: this.email,
		username: this.username,
		firstName: this.firstName,
		lastName: this.lastName,
		avatarSrc: this.avatarSrc,
		avatarData: this.avatarData?.toString(),
		lk: this.lk,
		hash: this.hash,
		salt: this.salt,
	};
});

const User: UserModel =
	models?.User || model<UserAttributes, UserModel>('User', userSchema);

export default User;
