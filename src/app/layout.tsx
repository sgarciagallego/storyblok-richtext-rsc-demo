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
