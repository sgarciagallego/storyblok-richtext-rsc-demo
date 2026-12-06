import { createApiClient } from '@storyblok/api-client';

import type { RichText } from '@/utils/cleanRichText';

type Region = Parameters<typeof createApiClient>[0]['region'];

const apiClient = createApiClient({
	accessToken: process.env.STORYBLOK_PREVIEW_TOKEN ?? '',
	region: (process.env.STORYBLOK_REGION ?? 'eu') as Region,
});

export async function getArticle() {
	const { data, error } = await apiClient.stories.get('richtext-check', {
		query: { version: 'draft' },
	});

	if (error || !data) {
		throw new Error('Expected the richtext-check story. Run pnpm seed.', {
			cause: error,
		});
	}

	return (data.story.content as unknown as { text: RichText }).text;
}
