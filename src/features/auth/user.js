import { Schema, model } from 'mongoose';

const userSchema = Schema({
	email: String,
	password: String,
});

export default model('User', userSchema);
