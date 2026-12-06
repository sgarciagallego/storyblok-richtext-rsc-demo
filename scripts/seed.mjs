// Writes the demo's rich text into a real Storyblok space through the
// Management API, then reads it back to see whether the link's custom
// `style` attribute survived the round trip.
import { article } from '../src/lib/article.ts';

const {
	STORYBLOK_SPACE_ID: space,
	STORYBLOK_PERSONAL_TOKEN: token,
	STORYBLOK_REGION: region = 'eu',
} = process.env;

if (!space || !token) {
	console.error(
		'Set STORYBLOK_SPACE_ID and STORYBLOK_PERSONAL_TOKEN in .env.local'
	);
	process.exit(1);
}

const hosts = {
	eu: 'https://mapi.storyblok.com',
	us: 'https://api-us.storyblok.com',
	ca: 'https://api-ca.storyblok.com',
	ap: 'https://api-ap.storyblok.com',
};

const base = `${hosts[region]}/v1/spaces/${space}`;

const mapi = async (path, init = {}) => {
	const response = await fetch(`${base}${path}`, {
		...init,
		headers: { Authorization: token, 'Content-Type': 'application/json' },
	});
	const body = await response.json().catch(() => ({}));

	if (!response.ok) {
		throw new Error(
			`${init.method ?? 'GET'} ${path}: ${response.status} ${JSON.stringify(body)}`
		);
	}

	return body;
};

const findLinks = node => [
	...(node.marks ?? []).filter(mark => mark.type === 'link'),
	...(node.content ?? []).flatMap(findLinks),
];

// 1. An "article" content type with a single rich text field
const { components } = await mapi('/components');

if (!components.some(component => component.name === 'article')) {
	await mapi('/components', {
		method: 'POST',
		body: JSON.stringify({
			component: {
				name: 'article',
				display_name: 'Article',
				is_root: true,
				schema: { text: { type: 'richtext', pos: 0 } },
			},
		}),
	});
	console.log('Created the article content type');
}

// 2. The story, created or updated, then published
const slug = 'richtext-check';
const story = {
	name: 'Rich text check',
	slug,
	content: { component: 'article', text: article },
};
const { stories } = await mapi(`/stories?with_slug=${slug}`);
const saved = stories.length
	? await mapi(`/stories/${stories[0].id}`, {
			method: 'PUT',
			body: JSON.stringify({ story, publish: 1 }),
		})
	: await mapi('/stories', {
			method: 'POST',
			body: JSON.stringify({ story, publish: 1 }),
		});

console.log(`Saved and published "${slug}" (story ${saved.story.id})`);

// 3. Did the Management API keep the raw style string?
const { story: stored } = await mapi(`/stories/${saved.story.id}`);
const [link] = findLinks(stored.content.text);

console.log('Link attributes as stored:', JSON.stringify(link?.attrs));
console.log(
	link?.attrs?.custom?.style
		? 'The Management API kept the raw style string. /live should return a 500.'
		: 'The Management API dropped the raw style string. /live should render.'
);
