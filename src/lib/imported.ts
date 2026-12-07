import { htmlToStoryblokRichtext } from '@storyblok/richtext/html-parser';

import type { RichText } from '@/utils/cleanRichText';

/*
 * The same content as `article`, written as HTML the way an older CMS might
 * store it, with inline styles for the alignment, colour, highlight and link.
 */
export const html = [
	'<h2 style="text-align: center">Membership benefits</h2>',
	'<p style="text-align: right">Members get <span style="color: #000000">free legal advice</span>',
	' and <mark style="background-color: #fff200">£10m liability cover</mark>.</p>',
	'<p>Read the <a href="/terms" style="font-weight: bold">full terms</a>.</p>',
].join('');

/*
 * Storyblok's own HTML importer. It turns the alignment, colour and highlight
 * into the same attributes and marks an editor would create. On the link, it
 * copies the style into `attrs.custom.style` as a string.
 */
export const imported = htmlToStoryblokRichtext(html) as unknown as RichText;
