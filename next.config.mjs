// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
	async redirects() {
		return [
			{
				source: '/tournaments',
				destination: '/dashboard/tournaments',
				permanent: true,
			},
		];
	},
};

export default nextConfig;
