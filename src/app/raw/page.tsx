import { StoryblokRichText } from '@storyblok/react';
import type { StoryblokRichTextInput } from '@storyblok/richtext';

import { article } from '@/lib/article';

// Render on every request. A static page would hit the error during
// `next build` instead of when the page is requested.
export const dynamic = 'force-dynamic';

// Renders the rich text as it is. The link's custom `style` string reaches
// React as a string, React throws, and the whole server render fails with a
// 500.
export default function RawPage() {
	return (
		<main>
			<StoryblokRichText document={article as StoryblokRichTextInput} />
		</main>
	);
}
