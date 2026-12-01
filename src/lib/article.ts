import type { RichText } from '@/utils/cleanRichText';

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
							custom: { style: 'font-weight: bold' },
						},
					},
				]),
				text('.'),
			],
		},
	],
};

export const withoutLink: RichText = {
	...article,
	content: article.content?.slice(0, 2),
};
