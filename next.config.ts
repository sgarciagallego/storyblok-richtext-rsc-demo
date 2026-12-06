import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	// Stops `next dev` writing an AGENTS.md file into the repo.
	agentRules: false,
	/*
	 * A strict style policy on /inline only, so the browser blocks the inline
	 * styles the renderer writes there. The other routes have no policy.
	 */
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
