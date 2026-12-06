import { article } from '../src/lib/article.ts';

const space = process.env.STORYBLOK_SPACE_ID;
const token = process.env.STORYBLOK_PERSONAL_TOKEN;
const region = process.env.STORYBLOK_REGION ?? 'eu';
const slug = 'richtext-check';

const hosts = {
	eu: 'https://mapi.storyblok.com',
	us: 'https://api-us.storyblok.com',
	ca: 'https://api-ca.storyblok.com',
	ap: 'https://api-ap.storyblok.com',
};

if (!space || !token) {
	process.stderr.write(
		'[seed] Set STORYBLOK_SPACE_ID and STORYBLOK_PERSONAL_TOKEN in .env.local.\n'
	);
	process.exit(1);
}

const base = `${hosts[region]}/v1/spaces/${space}`;

async function mapi(path, init = {}) {
	const response = await fetch(`${base}${path}`, {
		...init,
		headers: { Authorization: token, 'Content-Type': 'application/json' },
	});
	const body = await response.json().catch(() => ({}));

	if (!response.ok) {
		throw new Error(
			`${init.method ?? 'GET'} ${path} returned ${response.status}: ${JSON.stringify(body)}`
		);
	}

	return body;
}

const findLinks = node => [
	...(node.marks ?? []).filter(mark => mark.type === 'link'),
	...(node.content ?? []).flatMap(findLinks),
];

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
	process.stdout.write('[seed] Created the article content type.\n');
}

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

process.stdout.write(
	`[seed] Saved and published ${slug} as story ${saved.story.id}.\n`
);

const { story: stored } = await mapi(`/stories/${saved.story.id}`);
const [link] = findLinks(stored.content.text);

process.stdout.write(
	`[seed] Link attributes as stored: ${JSON.stringify(link?.attrs)}\n`
);
process.stdout.write(
	link?.attrs?.custom?.style
		? '[seed] The Management API kept the raw style string, so /live should return a 500.\n'
		: '[seed] The Management API dropped the raw style string, so /live should render.\n'
);
