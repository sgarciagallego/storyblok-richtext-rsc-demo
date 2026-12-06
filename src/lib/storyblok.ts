import { createApiClient } from '@storyblok/api-client';

import type { RichText } from '@/utils/cleanRichText';

type Region = Parameters<typeof createApiClient>[0]['region'];

const apiClient = createApiClient({
	accessToken: process.env.STORYBLOK_PREVIEW_TOKEN ?? '',
	region: (process.env.STORYBLOK_REGION ?? 'eu') as Region,
});

// Reads the story written by `pnpm seed` through the Content Delivery API.
export async function getArticle(): Promise<RichText> {
	const { data, error } = await apiClient.stories.get('richtext-check', {
		query: { version: 'draft' },
	});

	if (error || !data) throw error ?? new Error('No story returned');

	// The SDK types the field as its own rich text shape; the demo's cleaner
	// works on the narrower RichText type, so cast through unknown.
	return (data.story.content as unknown as { text: RichText }).text;
}
