import Link from 'next/link';

const routes: { href: string; status: number; text: string }[] = [
	{
		href: '/raw',
		status: 500,
		text: 'The rich text as it is. A link with a custom style attribute takes the page down.',
	},
	{
		href: '/inline',
		status: 200,
		text: "The same rich text without that link. Alignment, colour and highlights come out as inline styles, and this page's style-src 'self' policy blocks them.",
	},
	{
		href: '/clean',
		status: 200,
		text: 'The rich text cleaned before it renders, shown twice at different sizes.',
	},
	{
		href: '/live',
		status: 500,
		text: 'The same rich text, written to a real Storyblok space through the Management API and read back through the Content Delivery API. Storyblok keeps the style string, so this page fails too.',
	},
	{
		href: '/live/clean',
		status: 200,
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
				. Two of these pages return a 500 on purpose.
			</p>
			<ul>
				{routes.map(route => (
					<li key={route.href}>
						<Link href={route.href} prefetch={false}>
							{route.href}
						</Link>{' '}
						({route.status}
						): {route.text}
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
