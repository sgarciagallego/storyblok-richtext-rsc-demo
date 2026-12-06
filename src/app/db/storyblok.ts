import { createApiClient } from '@storyblok/api-client';

import type { RichText } from '@/utils/cleanRichText';

/*
 * The client only accepts its own region names, so the env string is cast to
 * that type.
 */
type Region = Parameters<typeof createApiClient>[0]['region'];

/*
 * @storyblok/react 8 doesn't fetch content itself, so the demo uses
 * @storyblok/api-client. A preview token can read drafts; a public token only
 * sees published content.
 */
const apiClient = createApiClient({
	accessToken: process.env.STORYBLOK_PREVIEW_TOKEN ?? '',
	region: (process.env.STORYBLOK_REGION ?? 'eu') as Region,
});

/**
 * Reads the story `pnpm seed` wrote, through the Content Delivery API, and
 * returns its rich text field.
 *
 * Errors are kept simple for the demo: any failure becomes one thrown error,
 * and Next.js shows its error page.
 */
export async function getArticle() {
	const { data, error } = await apiClient.stories.get('richtext-check', {
		/*
		 * The latest saved version, so changes made in the Visual Editor show
		 * up without publishing.
		 */
		query: { version: 'draft' },
	});

	if (error || !data) {
		throw new Error('Expected the richtext-check story. Run pnpm seed.', {
			cause: error,
		});
	}

	/*
	 * The SDK's type for rich text fields doesn't match the demo's looser
	 * RichText type, which is what cleanRichText walks, so the content is cast
	 * through unknown.
	 */
	return (data.story.content as unknown as { text: RichText }).text;
}
