import fs from 'node:fs';

import { defineConfig } from '@playwright/test';

if (fs.existsSync('.env.local')) process.loadEnvFile('.env.local');

export default defineConfig({
	testDir: './tests',
	use: {
		baseURL: 'http://localhost:3107',
		launchOptions: { executablePath: process.env.CHROME_PATH },
	},
	webServer: {
		command: 'pnpm build && pnpm start -p 3107',
		url: 'http://localhost:3107/clean',
		reuseExistingServer: false,
		timeout: 180000,
	},
});
