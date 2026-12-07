// Each test checks one claim from the post.
import { expect, test } from '@playwright/test';

import { imported } from '../src/lib/imported';

test('rendering the raw document fails the whole page', async ({ request }) => {
	const response = await request.get('/raw');
	expect(response.status()).toBe(500);
});

test('the cleaned document renders without inline styles', async ({ page }) => {
	const response = await page.goto('/clean');
	expect(response?.status()).toBe(200);
	await expect(page.locator('main [style]')).toHaveCount(0);
	await expect(page.locator('main mark')).toHaveCount(0);
	await expect(
		page.getByRole('link', { name: 'full terms' }).first()
	).toHaveAttribute('href', '/terms');
});

test('each instance sets its own heading and paragraph sizes', async ({
	page,
}) => {
	await page.goto('/clean');
	await expect(
		page.getByTestId('hero').getByRole('heading', { level: 2 })
	).toHaveClass('heading heading-lg');
	await expect(
		page.getByTestId('sidebar').getByRole('heading', { level: 2 })
	).toHaveClass('heading heading-sm');
	await expect(page.getByTestId('hero').locator('p').first()).toHaveClass(
		'body body-lg'
	);
	await expect(page.getByTestId('sidebar').locator('p').first()).toHaveClass(
		'body body-sm'
	);
});

test('editor formatting reaches the page as inline styles', async ({
	page,
}) => {
	await page.goto('/inline');
	await expect(page.locator('h2')).toHaveAttribute(
		'style',
		'text-align:center'
	);
	await expect(page.locator('p').first()).toHaveAttribute(
		'style',
		'text-align:right'
	);
	await expect(page.locator('span[style="color:#000000"]')).toHaveCount(1);
	await expect(
		page.locator('mark[style="background-color:#fff200"]')
	).toHaveCount(1);
});

test('a strict style-src policy blocks those inline styles', async ({
	page,
}) => {
	// The browser reports blocked styles as console messages.
	const violations: string[] = [];
	page.on('console', message => {
		if (message.text().includes('Content Security Policy'))
			violations.push(message.text());
	});
	await page.goto('/inline');
	// `start` is the default, so the centre alignment never applied.
	await expect(page.locator('h2')).toHaveCSS('text-align', 'start');
	expect(violations.length).toBeGreaterThan(0);
});

test("Storyblok's HTML importer keeps a link's style string", async ({
	request,
}) => {
	// The importer turns the link's inline style into a custom attribute.
	const link = imported.content
		?.flatMap(node => node.content ?? [])
		.flatMap(node => node.marks ?? [])
		.find(mark => mark.type === 'link');
	expect(link?.attrs?.custom).toEqual({ style: 'font-weight: bold' });

	const response = await request.get('/imported');
	expect(response.status()).toBe(500);
});

test('the cleaned import renders without inline styles', async ({ page }) => {
	const response = await page.goto('/imported/clean');
	expect(response?.status()).toBe(200);
	await expect(page.locator('main [style]')).toHaveCount(0);
	await expect(page.locator('main mark')).toHaveCount(0);
	await expect(
		page.getByRole('link', { name: 'full terms' })
	).toHaveAttribute('href', '/terms');
});

// These need a seeded space, and are skipped without a preview token.
test.describe('a real Storyblok space', () => {
	test.skip(
		!process.env.STORYBLOK_PREVIEW_TOKEN,
		'Set STORYBLOK_PREVIEW_TOKEN and run pnpm seed.'
	);

	test('the raw style string survives the APIs and fails the page', async ({
		request,
	}) => {
		/*
		 * Check the story loads first, so a bad token can't make /live fail for
		 * the wrong reason.
		 */
		const story = await request.get('/live/clean');
		expect(story.status()).toBe(200);

		const response = await request.get('/live');
		expect(response.status()).toBe(500);
	});

	test('the cleaned story renders without inline styles', async ({
		page,
	}) => {
		const response = await page.goto('/live/clean');
		expect(response?.status()).toBe(200);
		await expect(page.locator('main [style]')).toHaveCount(0);
		await expect(
			page.getByRole('link', { name: 'full terms' })
		).toHaveAttribute('href', '/terms');
	});
});
