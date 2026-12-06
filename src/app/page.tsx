/*
 * The landing page, styled like novicist.com. Its stylesheet is imported here
 * rather than in the root layout, so the demo routes render without any site
 * CSS and show exactly what Storyblok's renderer outputs.
 */
import '@/styles/globals.css';

const link =
	'text-tone-100 underline decoration-underline [text-decoration-thickness:var(--spacing-x1)] underline-offset-[var(--spacing-x3)] hover:cursor-pointer hover:bg-background-hover focus-visible:bg-tone-100 focus-visible:text-tone-0 focus-visible:no-underline focus-visible:outline-none active:bg-tone-100 active:text-tone-0 active:no-underline active:outline-none';

const deck = [
	'grid',
	'list-none',
	'gap-x5',
	'ps-0',
	'lg:grid-cols-2',
	'[&>li]:mb-0!',
	'[&_a]:block',
	'[&_a]:hairline',
	'[&_a]:border-border',
	'[&_a]:rounded-parent',
	'[&_a]:bg-layer',
	'[&_a]:no-underline',
	'[&_a]:px-[calc(var(--spacing-layer)*2)]',
	'[&_a]:py-layer',
	'trimmed:[&_a]:py-[calc(var(--spacing-layer)*3)]',
	'[&_a:hover]:bg-layer-hover',
	'[&_a:focus-visible]:border-tone-100',
	'[&_a:focus-visible]:bg-layer-hover',
	'[&_a:focus-visible]:outline-none',
	'[&_a:active]:border-tone-100',
	'[&_a:active]:bg-layer-hover',
	'[&_h2]:mb-0',
	'trimmed:[&_h2]:py-[calc((1lh-1cap)/2)]',
	'trimmed:[&_h2]:-mt-[calc((1lh-1cap)/2)]',
	'trimmed:[&_h2]:mb-[calc(var(--spacing-x5)-(1lh-1cap)/2)]',
	'[&_h2]:font-sans',
	'[&_h2]:text-base',
	'[&_h2]:leading-[1.75]',
	'[&_h2]:font-normal',
	'[&_h2]:tracking-normal',
	'[&_p]:font-mono',
	'[&_p]:text-sm',
	'[&_p]:text-text',
].join(' ');

const routes: { href: string; text: string }[] = [
	{
		href: '/raw',
		text: 'The rich text as it is. A link with a custom style attribute takes the page down.',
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
		href: '/live',
		text: 'The same rich text, written to a real Storyblok space through the Management API and read back through the Content Delivery API. Storyblok keeps the style string, so this page fails too.',
	},
	{
		href: '/live/clean',
		text: 'The story from the real space, cleaned before it renders.',
	},
];

const external: { name: string; href: string; brand?: string }[] = [
	{
		name: 'Read the post',
		href: 'https://novicist.com/writing/cleaning-storyblok-richtext-in-rsc',
	},
	{
		name: 'Source on GitHub',
		href: 'https://github.com/sgarciagallego/storyblok-richtext-rsc-demo',
		brand: 'bg-brand-github',
	},
	{
		name: 'novicist.com',
		href: 'https://novicist.com',
	},
];

export default function HomePage() {
	return (
		<div className="app">
			<header>
				<h1>Storyblok rich text in React Server Components</h1>
			</header>
			<main>
				<p>
					The demo behind{' '}
					<a
						href={external[0].href}
						target="_blank"
						rel="noopener noreferrer"
						className={link}
					>
						Cleaning Storyblok richtext in RSC
						<span className="sr-only"> (opens in a new tab)</span>
					</a>
					. Some of these pages fail on purpose.
				</p>
				<div>
					<ol className={deck}>
						{routes.map(route => (
							<li key={route.href}>
								{/*
								 * Plain links load each route fresh, so the
								 * landing page's CSS never carries over, and
								 * nothing is prefetched from the routes that
								 * fail.
								 */}
								<a href={route.href}>
									<h2>{route.href}</h2>
									<p>{route.text}</p>
								</a>
							</li>
						))}
					</ol>
				</div>
			</main>
			<footer className="mt-x7 flex flex-wrap items-center justify-between gap-x-x5 gap-y-x3 max-sm:min-h-x7 sm:min-h-x6">
				<ul className="flex list-none flex-wrap items-center gap-x-x5 gap-y-x3 ps-0 [&>li]:mb-0">
					{external.map(item => (
						<li key={item.href}>
							<a
								href={item.href}
								target="_blank"
								rel="noopener noreferrer"
								className={link}
							>
								{item.brand && (
									<span
										className={`mr-x3 inline-block h-x4 w-x4 ${item.brand}`}
									/>
								)}
								{item.name}
								<span className="sr-only">
									{' '}
									(opens in a new tab)
								</span>
							</a>
						</li>
					))}
				</ul>
			</footer>
		</div>
	);
}
