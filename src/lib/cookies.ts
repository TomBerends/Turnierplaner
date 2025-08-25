// defined in this separate file to circumvent the following error:
// You're importing a component that needs "next/headers". That only works in a Server Component which is not supported in the pages/ directory. Read more: https://nextjs.org/docs/app/building-your-application/rendering/server-components
'use server';

import { cookies as _cookies } from 'next/headers';

export const cookies = async () => {
	return await _cookies();
};
