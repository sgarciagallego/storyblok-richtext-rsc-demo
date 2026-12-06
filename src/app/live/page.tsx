import { StoryblokRichText } from '@storyblok/react';
import type { StoryblokRichTextInput } from '@storyblok/richtext';

import { getArticle } from '@/app/db/storyblok';

export const dynamic = 'force-dynamic';

/*
 * The same as /raw, but the story comes from a real Storyblok space, so run
 * `pnpm seed` first. Storyblok keeps the raw style string, so this fails with a
 * 500 too.
 */
export default async function LivePage() {
	const text = await getArticle();

	return (
		<main>
			<StoryblokRichText document={text as StoryblokRichTextInput} />
		</main>
	);
}
