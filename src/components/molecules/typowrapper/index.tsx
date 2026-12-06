import {
	type StoryblokReactRichTextProps,
	StoryblokRichText,
} from '@storyblok/react';
import type { StoryblokRichTextInput } from '@storyblok/richtext';

import cleanRichText, { type RichText } from '@/utils/cleanRichText';

type Size = 'sm' | 'md' | 'lg';

type TypoData = {
	heading: Size;
	paragraph: Size;
};

/*
 * Classes from your own CSS take the place of the inline styles the editor
 * would have added.
 */
const headingSizes: Record<Size, string> = {
	sm: 'heading heading-sm',
	md: 'heading heading-md',
	lg: 'heading heading-lg',
};

const paragraphSizes: Record<Size, string> = {
	sm: 'body body-sm',
	md: 'body body-md',
	lg: 'body body-lg',
};

const Heading = ({
	attrs,
	children,
	context,
}: StoryblokReactRichTextProps<'heading', TypoData>) => {
	// Storyblok passes the heading level in `attrs.level`. Default to h2.
	const Tag = `h${attrs?.level ?? 2}` as 'h2';

	// `context.data` is whatever TypoWrapper passed to the `data` prop.
	return <Tag className={headingSizes[context.data.heading]}>{children}</Tag>;
};

const Paragraph = ({
	children,
	context,
}: StoryblokReactRichTextProps<'paragraph', TypoData>) => (
	<p className={paragraphSizes[context.data.paragraph]}>{children}</p>
);

/**
 * Renders rich text through custom heading and paragraph components.
 *
 * The `heading` and `paragraph` sizes reach those components through the
 * `data` prop, added in @storyblok/react 8, so the same content can render at
 * different sizes on one page. The content is cleaned first unless
 * `clean={false}`, which is there to show what happens without it.
 */
export default function TypoWrapper({
	content,
	heading = 'md',
	paragraph = 'md',
	clean = true,
}: {
	content: RichText;
	heading?: Size;
	paragraph?: Size;
	clean?: boolean;
}) {
	return (
		<StoryblokRichText
			document={
				(clean
					? cleanRichText(content)
					: content) as StoryblokRichTextInput
			}
			components={{ heading: Heading, paragraph: Paragraph }}
			data={{ heading, paragraph }}
		/>
	);
}
