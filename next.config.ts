import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	agentRules: false,
	headers: async () => [
		{
			source: '/inline',
			headers: [
				{ key: 'Content-Security-Policy', value: "style-src 'self'" },
			],
		},
	],
};

export default nextConfig;
