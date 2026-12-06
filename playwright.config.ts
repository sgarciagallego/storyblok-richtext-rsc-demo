import fs from 'node:fs';

import { defineConfig } from '@playwright/test';

// Load .env.local so the tests can tell whether a Storyblok token is set.
// Without one, the live tests are skipped.
if (fs.existsSync('.env.local')) process.loadEnvFile('.env.local');

export default defineConfig({
	testDir: './tests',
	use: {
		baseURL: 'http://localhost:3107',
		// Optional: point CHROME_PATH at a local Chrome instead of Playwright's.
		launchOptions: { executablePath: process.env.CHROME_PATH },
	},
	// Tests run against a production build, because that's where the 500
	// matters. Port 3107 avoids clashing with a dev server on 3000.
	webServer: {
		command: 'pnpm build && pnpm start -p 3107',
		url: 'http://localhost:3107/clean',
		reuseExistingServer: false,
		timeout: 180000,
	},
});
