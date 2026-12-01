type Attrs = Record<string, unknown>;

export type RichText = {
	type: string;
	text?: string;
	attrs?: Attrs;
	marks?: { type: string; attrs?: Attrs }[];
	content?: RichText[];
};

const blockedAttrs = new Set(['textAlign', 'style', 'color']);
const blockedMarks = new Set(['textStyle', 'highlight']);

const cleanAttrs = (attrs: Attrs = {}) => {
	const kept = Object.fromEntries(
		Object.entries(attrs).filter(([key]) => !blockedAttrs.has(key))
	);

	if (kept.custom && typeof kept.custom === 'object') {
		kept.custom = cleanAttrs(kept.custom as Attrs);
	}

	return kept;
};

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
