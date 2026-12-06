/*
 * The only site CSS is a sans-serif body font. It's a stylesheet, so the CSP
 * on /inline still allows it, and it adds no style attributes to the pages.
 */
import '@/styles/globals.css';

import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Storyblok rich text in React Server Components',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en-GB">
			<body>{children}</body>
		</html>
	);
}
