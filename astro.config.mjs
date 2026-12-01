// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://docs.mdblist.com',
	// Emit /docs/supporter.html (served as /docs/supporter) so existing links keep working.
	build: { format: 'file' },
	redirects: {
		'/docs/howto/trakt_to_radarr': '/docs/third-party/radarr',
	},
	integrations: [
		starlight({
			title: 'MDBList Docs',
			description: 'Documentation for mdblist.com: dynamic movie and show lists, integrations, API and supporter perks.',
			logo: { src: './src/assets/mdblist.png', alt: 'MDBList' },
			favicon: '/favicon-32x32.png',
			head: [
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' } },
				{ tag: 'link', attrs: { rel: 'manifest', href: '/site.webmanifest' } },
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#0f1219' } },
			],
			social: [
				{ icon: 'discord', label: 'Discord', href: 'https://discord.gg/bDWQb3mGkr' },
				{ icon: 'reddit', label: 'Reddit', href: 'https://www.reddit.com/r/mdblist/' },
			],
			customCss: [
				'@fontsource-variable/inter',
				'@fontsource/inter-tight/700.css',
				'@fontsource/inter-tight/800.css',
				'./src/styles/mdb.css',
			],
			components: {
				SocialIcons: './src/components/HeaderLinks.astro',
			},
			lastUpdated: false,
			sidebar: [
				{
					label: 'Lists',
					items: [
						'docs/list_types',
						'docs/keywords',
						'docs/score',
						'docs/popular_lists',
						'docs/external_lists',
						'docs/import_from_names',
					],
				},
				{ label: 'How-To', items: [{ autogenerate: { directory: 'docs/howto' } }] },
				{ label: 'Third-party', items: [{ autogenerate: { directory: 'docs/third-party' } }] },
				{ label: 'RSS Feed', items: [{ autogenerate: { directory: 'docs/rss' } }] },
				{
					label: 'More',
					items: [
						'docs/api',
						{ slug: 'docs/supporter', badge: { text: 'Perks', variant: 'tip' } },
					],
				},
			],
		}),
	],
});
