import Link from 'next/link';

// Every route in the demo, in the order to present them, with what it shows.
const routes: { href: string; text: string }[] = [
	{
		href: '/raw',
		text: 'The rich text as it is. A link with a custom style attribute takes the page down.',
	},
	{
		href: '/imported',
		text: "The same content as HTML with inline styles, run through Storyblok's own HTML importer. The importer keeps the link's style string, so this page fails too.",
	},
	{
		href: '/inline',
		text: "The same rich text without that link. Alignment, colour and highlights come out as inline styles, and this page's style-src 'self' policy blocks them.",
	},
	{
		href: '/clean',
		text: 'The rich text cleaned before it renders, shown twice at different sizes.',
	},
	{
		href: '/imported/clean',
		text: 'The imported HTML, cleaned before it renders.',
	},
	{
		href: '/live',
		text: 'The same rich text, written to a real Storyblok space through the Management API and read back through the Content Delivery API. Storyblok keeps the style string, so this page fails too.',
	},
	{
		href: '/live/clean',
		text: 'The story from the real space, cleaned before it renders.',
	},
];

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
			<p>
				<a href="https://github.com/sgarciagallego/storyblok-richtext-rsc-demo">
					Source on GitHub
				</a>
			</p>
		</main>
	);
}
