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
	const Tag = `h${attrs?.level ?? 2}` as 'h2';

	return <Tag className={headingSizes[context.data.heading]}>{children}</Tag>;
};

const Paragraph = ({
	children,
	context,
}: StoryblokReactRichTextProps<'paragraph', TypoData>) => (
	<p className={paragraphSizes[context.data.paragraph]}>{children}</p>
);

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
