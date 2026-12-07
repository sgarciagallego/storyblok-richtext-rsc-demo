import Link from 'next/link';

type Route = { href: string; text: string };

// The four routes that show the problem and the fix, in the order to present them.
const demo: Route[] = [
	{
		href: '/raw',
		text: 'A link with a style string crashes React, and the page returns a 500.',
	},
	{
		href: '/imported',
		text: "Storyblok's own HTML importer creates that link from ordinary HTML. Same 500.",
	},
	{
		href: '/inline',
		text: "Without the link, the page renders. Alignment, colour and highlights come out as inline styles, and this page's CSP blocks them.",
	},
	{
		href: '/clean',
		text: 'The same rich text, cleaned before it renders, at two sizes.',
	},
];

// The same checks on imported content and a real Storyblok space.
const more: Route[] = [
	{ href: '/imported/clean', text: 'The imported HTML, cleaned.' },
	{
		href: '/live',
		text: 'The rich text from a real Storyblok space. Still a 500.',
	},
	{ href: '/live/clean', text: 'The story from the real space, cleaned.' },
];

function RouteList({ routes }: { routes: Route[] }) {
	return (
		<ul>
			{routes.map(route => (
				<li key={route.href}>
					{/*
					 * Prefetching is off because some routes fail on
					 * purpose, and would log errors before anyone clicks.
					 */}
					<Link href={route.href} prefetch={false}>
						{route.href}
					</Link>
					: {route.text}
				</li>
			))}
		</ul>
	);
}

export default function HomePage() {
	return (
		<main>
			<h1>Storyblok rich text in React Server Components</h1>
			<p>
				The demo behind{' '}
				<a href="https://novicist.com/writing/cleaning-storyblok-richtext-in-rsc">
					Cleaning Storyblok richtext in RSC
				</a>
				. Some of these pages fail on purpose.
			</p>
			<h2>The demo</h2>
			<RouteList routes={demo} />
			<h2>More checks</h2>
			<RouteList routes={more} />
			<p>
				<a href="https://github.com/sgarciagallego/storyblok-richtext-rsc-demo">
					Source on GitHub
				</a>
			</p>
		</main>
	);
}
