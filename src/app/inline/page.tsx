import { StoryblokRichText } from '@storyblok/react';
import type { StoryblokRichTextInput } from '@storyblok/richtext';

import { withoutLink } from '@/lib/article';

export const dynamic = 'force-dynamic';

/*
 * Renders the rich text without the problem link. It works, but alignment,
 * colour and the highlight come out as inline `style` attributes.
 * next.config.ts gives this route a `style-src 'self'` policy, so the browser
 * blocks them.
 */
export default function InlinePage() {
	return (
		<main>
			<StoryblokRichText
				document={withoutLink as StoryblokRichTextInput}
			/>
		</main>
	);
}
