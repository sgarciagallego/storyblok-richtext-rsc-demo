import { htmlToStoryblokRichtext } from '@storyblok/richtext/html-parser';

import type { RichText } from '@/utils/cleanRichText';

// A paragraph as an older CMS might store it, with an inline style on the link.
export const html =
	'<p>Read the <a href="/terms" style="font-weight: bold">full terms</a>.</p>';

/*
 * Storyblok's own HTML importer. It drops `style` from paragraphs and spans and
 * logs a warning. On a link, it copies the string into `attrs.custom.style` and
 * logs nothing.
 */
export const imported = htmlToStoryblokRichtext(html) as unknown as RichText;
