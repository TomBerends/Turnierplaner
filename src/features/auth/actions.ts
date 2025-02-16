'use server';

import { AUTH_COOKIE } from '@/features/auth/constants';
import { cookies } from 'next/headers';

export async function getSession() {
	const session = cookies().get(AUTH_COOKIE);

	if (!session) {
		return null;
	}

	return session;
}
