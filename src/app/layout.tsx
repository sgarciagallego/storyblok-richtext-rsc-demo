import type { Metadata } from 'next';

import { heading, mono } from '@/fonts';

export const metadata: Metadata = {
	title: 'Storyblok rich text in React Server Components',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en-GB" className={`${heading.variable} ${mono.variable}`}>
			<body>{children}</body>
		</html>
	);
}
