import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const versions = [
	{ react: '7.2.0', richtext: '5.2.0', entry: 'dist/rsc.mjs' },
	{ react: '7.5.2', richtext: '5.5.2', entry: 'dist/rsc.mjs' },
	{ react: '8.0.0', richtext: '5.5.2', entry: 'dist/richtext/renderer.mjs' },
];

const paragraph = (attrs, text = 'Text', marks) => ({
	type: 'doc',
	content: [
		{
			type: 'paragraph',
			attrs,
			content: [{ type: 'text', text, ...(marks && { marks }) }],
		},
	],
});

const link = custom =>
	paragraph({}, 'Link', [
		{ type: 'link', attrs: { href: '/a', linktype: 'url', custom } },
	]);

const cases = {
	'paragraph textAlign': paragraph({ textAlign: 'center' }),
	'heading textAlign': {
		type: 'doc',
		content: [
			{
				type: 'heading',
				attrs: { level: 2, textAlign: 'right' },
				content: [{ type: 'text', text: 'Heading' }],
			},
		],
	},
	'textStyle colour': paragraph({}, 'Red', [
		{ type: 'textStyle', attrs: { color: '#c00' } },
	]),
	highlight: paragraph({}, 'Highlight', [
		{ type: 'highlight', attrs: { color: '#ff0' } },
	]),
	'styled class': paragraph({}, 'Brand', [
		{ type: 'styled', attrs: { class: 'brand' } },
	]),
	'link custom rel': link({ rel: 'nofollow' }),
	'link custom style': link({ style: 'color: red' }),
	'paragraph style string': paragraph({ style: 'color: red' }),
	'textStyle style string': paragraph({}, 'Style', [
		{ type: 'textStyle', attrs: { style: 'font-size: 20px' } },
	]),
};

const write = line => process.stdout.write(`${line}\n`);

for (const version of versions) {
	const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'storyblok-'));

	try {
		fs.writeFileSync(
			path.join(directory, 'package.json'),
			'{"private":true}'
		);
		execFileSync(
			'pnpm',
			[
				'add',
				`@storyblok/react@${version.react}`,
				`@storyblok/richtext@${version.richtext}`,
				'react@19.3.1',
				'react-dom@19.3.1',
			],
			{ cwd: directory, stdio: 'ignore' }
		);

		const require = createRequire(path.join(directory, 'package.json'));
		const React = require('react');
		const { renderToString } = require('react-dom/server');
		const sdk = fs.realpathSync(
			path.join(directory, 'node_modules/@storyblok/react')
		);
		const resolved = JSON.parse(
			fs.readFileSync(path.join(sdk, '../richtext/package.json'), 'utf8')
		).version;
		const renderer = await import(
			pathToFileURL(path.join(sdk, version.entry)).href
		);
		const render = renderer.createRichTextRenderer({});

		write(
			`\n@storyblok/react ${version.react}, @storyblok/richtext ${resolved}`
		);

		for (const [name, document] of Object.entries(cases)) {
			try {
				const html = renderToString(
					React.createElement(React.Fragment, null, render(document))
				);
				write(`  ok     ${name.padEnd(24)} ${html}`);
			} catch (error) {
				write(
					`  error  ${name.padEnd(24)} ${error.message.split('\n')[0]}`
				);
			}
		}
	} finally {
		fs.rmSync(directory, { recursive: true, force: true });
	}
}
