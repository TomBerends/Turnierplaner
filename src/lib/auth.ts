import crypto from 'node:crypto';

export const createSalt = () => crypto.randomBytes(16).toString('hex');

export const createSaltedHash = (password: string, salt: string) =>
	crypto.pbkdf2Sync(password, salt, 100000, 256, 'sha256').toString('hex');
