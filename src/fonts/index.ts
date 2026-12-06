/*
 * The same fonts as novicist.com: Bricolage Grotesque for headings and Maple
 * Mono (SIL Open Font License, see mono/OFL.txt) for code and small print.
 * The site's body font, Wotfard, is licensed only for the site itself, so it
 * isn't included in this public repo.
 */
import { Bricolage_Grotesque } from 'next/font/google';
import localFont from 'next/font/local';

export const heading = Bricolage_Grotesque({
	subsets: ['latin'],
	display: 'swap',
	fallback: ['sans-serif'],
	variable: '--heading',
});

export const mono = localFont({
	src: [
		{
			path: './mono/roman/400.woff2',
			weight: '400',
			style: 'normal',
		},
		{
			path: './mono/italic/400.woff2',
			weight: '400',
			style: 'italic',
		},
		{
			path: './mono/roman/800.woff2',
			weight: '800',
			style: 'normal',
		},
		{
			path: './mono/italic/800.woff2',
			weight: '800',
			style: 'italic',
		},
	],
	display: 'swap',
	fallback: ['monospace'],
	variable: '--mono',
});
