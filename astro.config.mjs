// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://docs.mdblist.com',
	// Emit /docs/supporter.html (served as /docs/supporter) so existing links keep working.
	build: { format: 'file' },
	redirects: {
		'/docs/howto/trakt_to_radarr': '/docs/third-party/radarr',
		'/docs/third-party/sonarr': '/docs/third-party/radarr',
		'/docs/howto': '/docs/howto/create_list',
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
			routeMiddleware: './src/routeData.ts',
			sidebar: [
				{
					label: 'Getting started',
					items: [
						{ slug: 'docs/howto/create_list', label: 'Create your first list' },
						{ slug: 'docs/account', label: 'Account & sign-in' },
						{ slug: 'docs/import_export', label: 'Import & export' },
					],
				},
				{
					label: 'Lists',
					items: [
						'docs/list_types',
						{ slug: 'docs/lists/managing', label: 'Managing your lists' },
						{ slug: 'docs/lists/sort_order', label: 'Sort order' },
						{ slug: 'docs/lists/collaborative', label: 'Collaborative lists' },
						{ slug: 'docs/lists/not_interested', label: "Hide titles you don't want" },
						'docs/external_lists',
						'docs/popular_lists',
						'docs/import_from_names',
						'docs/keywords',
						'docs/score',
					],
				},
				{
					label: 'Tracking',
					items: [
						{ slug: 'docs/tracking', label: 'History, ratings & collection' },
						'docs/tracking/up_next',
						'docs/tracking/calendar',
						'docs/tracking/stats',
					],
				},
				{
					label: 'Discover',
					items: [
						'docs/discover/titles',
						'docs/discover/people',
						'docs/discover/franchises',
						'docs/discover/community',
					],
				},
				{
					label: 'Integrations',
					items: [
						{ slug: 'docs/third-party', label: 'Overview' },
						{ slug: 'docs/third-party/reeel', label: 'Reeel (iOS & Android)' },
						{
							label: 'Plex',
							items: [
								{ slug: 'docs/third-party/plex', label: 'Plex Sync' },
								{ slug: 'docs/howto/plex_scrobbler', label: 'Webhook scrobbling' },
							],
						},
						{ slug: 'docs/third-party/jellyfin_emby', label: 'Jellyfin & Emby' },
						'docs/third-party/kodi',
						'docs/third-party/stremio',
						{
							label: 'Radarr & Sonarr',
							items: [
								{ slug: 'docs/third-party/radarr', label: 'Overview' },
								{ slug: 'docs/howto/mdblist_to_radarr', label: 'Add a list to Radarr' },
								{ slug: 'docs/howto/arr_library_sync', label: 'Library sync', badge: { text: '★', variant: 'caution' } },
							],
						},
						{
							label: 'Community apps',
							items: [
								{ slug: 'docs/third-party/community', label: 'All community apps' },
								'docs/third-party/kometa',
								'docs/third-party/notifiarr',
							],
						},
						{ slug: 'docs/third-party/trakt', label: 'Trakt', badge: { text: 'Changed', variant: 'note' } },
					],
				},
				{
					label: 'Notifications & RSS',
					items: [
						{ slug: 'docs/rss', label: 'RSS feeds' },
						{ slug: 'docs/rss/telegram', label: 'Telegram via IFTTT' },
						{ slug: 'docs/rss/zappier', label: 'Discord via Zapier' },
					],
				},
				{
					label: 'More',
					items: [
						{ slug: 'docs/profile', label: 'Profile & themes' },
						'docs/api',
						'docs/api_usage',
						{ slug: 'docs/supporter', badge: { text: 'Perks', variant: 'tip' } },
					],
				},
			],
		}),
	],
});
