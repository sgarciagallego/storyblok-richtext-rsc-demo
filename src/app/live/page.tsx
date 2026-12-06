import { StoryblokRichText } from '@storyblok/react';
import type { StoryblokRichTextInput } from '@storyblok/richtext';

import { getArticle } from '@/lib/storyblok';

export const dynamic = 'force-dynamic';

// The same rich text as /raw, but fetched from a real space.
export default async function LivePage() {
	const text = await getArticle();

	return (
		<main>
			<StoryblokRichText document={text as StoryblokRichTextInput} />
		</main>
	);
}
