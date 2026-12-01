import { StoryblokRichText } from '@storyblok/react';
import type { StoryblokRichTextInput } from '@storyblok/richtext';

import { article } from '@/lib/article';

export const dynamic = 'force-dynamic';

export default function RawPage() {
	return (
		<main>
			<StoryblokRichText document={article as StoryblokRichTextInput} />
		</main>
	);
}
