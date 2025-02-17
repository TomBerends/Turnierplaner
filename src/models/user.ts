import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';
import { createSalt, createSaltedHash } from '@/lib/auth';

interface IUser {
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

type UserModel = Model<IUser, {}, UserMethods, UserVirtuals>;

interface UserMethods {
	setPassword: (password: string) => void;
	isPasswordValid: (password: string) => boolean;
}

interface UserVirtuals {
	fullName: string;
}

export type UserDocument = HydratedDocument<IUser, UserMethods & UserVirtuals>;

const userSchema: Schema<IUser, UserModel, UserMethods, {}, UserVirtuals> =
	new Schema(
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

const User: UserModel =
	models.User || model<IUser, UserModel>('User', userSchema);
export default User;
