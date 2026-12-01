import { StoryblokRichText } from '@storyblok/react';
import type { StoryblokRichTextInput } from '@storyblok/richtext';

import { withoutLink } from '@/lib/article';

export const dynamic = 'force-dynamic';

export default function InlinePage() {
	return (
		<main>
			<StoryblokRichText
				document={withoutLink as StoryblokRichTextInput}
			/>
		</main>
	);
}
