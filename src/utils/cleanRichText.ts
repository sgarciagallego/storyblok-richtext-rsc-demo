type Attrs = Record<string, unknown>;

/**
 * A loose version of a Storyblok rich text node, with just enough shape to
 * walk the tree. The SDK's own types are stricter, which is why the pages cast
 * to `StoryblokRichTextInput` before rendering.
 */
export type RichText = {
	type: string;
	text?: string;
	attrs?: Attrs;
	marks?: { type: string; attrs?: Attrs }[];
	content?: RichText[];
};

/*
 * Attributes that turn into inline styles. `textAlign` comes from the alignment
 * buttons, `color` from text colour, and `style` is the raw string that makes
 * React throw.
 */
const blockedAttrs = new Set(['textAlign', 'style', 'color']);

/*
 * Marks that only exist to add inline styles. Removing a mark keeps the text
 * inside it.
 */
const blockedMarks = new Set(['textStyle', 'highlight']);

/*
 * Links keep any custom attributes an editor adds under `attrs.custom`, and the
 * renderer copies them straight onto the <a>. That object gets cleaned too, or
 * a `style` string hidden there would still get through.
 */
const cleanAttrs = (attrs: Attrs = {}) => {
	const kept = Object.fromEntries(
		Object.entries(attrs).filter(([key]) => !blockedAttrs.has(key))
	);

	if (kept.custom && typeof kept.custom === 'object') {
		kept.custom = cleanAttrs(kept.custom as Attrs);
	}

	return kept;
};

/**
 * Removes the editor formatting a site doesn't accept from Storyblok rich
 * text, so the renderer never writes inline styles or hands React a `style`
 * string. Run it on the JSON before passing it to `StoryblokRichText`.
 *
 * It walks the whole tree, cleaning each node's attributes and marks and then
 * every child, and returns a new document without changing the original.
 *
 * @see https://novicist.com/writing/cleaning-storyblok-richtext-in-rsc
 */
export default function cleanRichText(node: RichText): RichText {
	return {
		...node,
		...(node.attrs && { attrs: cleanAttrs(node.attrs) }),
		...(node.marks && {
			marks: node.marks
				.filter(mark => !blockedMarks.has(mark.type))
				.map(mark => ({ ...mark, attrs: cleanAttrs(mark.attrs) })),
		}),
		...(node.content && { content: node.content.map(cleanRichText) }),
	};
}
