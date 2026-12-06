import { StoryblokRichText } from '@storyblok/react';
import type { StoryblokRichTextInput } from '@storyblok/richtext';

import { imported } from '@/lib/imported';

export const dynamic = 'force-dynamic';

/*
 * Renders HTML that went through Storyblok's importer, as it is. The link's
 * `style` string survives the import, React throws, and the page fails with a
 * 500.
 */
export default function ImportedPage() {
	return (
		<main>
			<StoryblokRichText document={imported as StoryblokRichTextInput} />
		</main>
	);
}
