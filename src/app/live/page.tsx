import { StoryblokRichText } from '@storyblok/react';
import type { StoryblokRichTextInput } from '@storyblok/richtext';

import { getArticle } from '@/app/db/storyblok';

export const dynamic = 'force-dynamic';

export default async function LivePage() {
	const text = await getArticle();

	return (
		<main>
			<StoryblokRichText document={text as StoryblokRichTextInput} />
		</main>
	);
}
