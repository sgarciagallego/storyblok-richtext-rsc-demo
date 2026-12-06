/*
 * The rich text every local route renders, and what `pnpm seed` writes to a
 * real space. It has one of each thing that causes trouble: an aligned heading
 * and paragraph, a text colour, a highlight and a link with a custom `style`
 * attribute. The shape matches what the Content Delivery API returns for a rich
 * text field.
 */
import type { RichText } from '@/utils/cleanRichText';

// Builds a text node, adding marks only when there are some.
const text = (value: string, marks?: RichText['marks']): RichText => ({
	type: 'text',
	text: value,
	...(marks && { marks }),
});

export const article: RichText = {
	type: 'doc',
	content: [
		{
			type: 'heading',
			attrs: { level: 2, textAlign: 'center' },
			content: [text('Membership benefits')],
		},
		{
			type: 'paragraph',
			attrs: { textAlign: 'right' },
			content: [
				text('Members get '),
				text('free legal advice', [
					{ type: 'textStyle', attrs: { color: '#000000' } },
				]),
				text(' and '),
				text('£10m liability cover', [
					{ type: 'highlight', attrs: { color: '#fff200' } },
				]),
				text('.'),
			],
		},
		{
			type: 'paragraph',
			content: [
				text('Read the '),
				text('full terms', [
					{
						type: 'link',
						attrs: {
							href: '/terms',
							linktype: 'url',
							/*
							 * A custom attribute, as an editor would add in the
							 * link dialog. The renderer passes it to the <a> as
							 * a string, and React only accepts an object.
							 */
							custom: { style: 'font-weight: bold' },
						},
					},
				]),
				text('.'),
			],
		},
	],
};

/*
 * Everything except the paragraph with the link, so /inline renders without
 * crashing.
 */
export const withoutLink: RichText = {
	...article,
	content: article.content?.slice(0, 2),
};
