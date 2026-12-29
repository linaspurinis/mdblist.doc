// Supporter tiers and their limits. Mirrors mdbweb (movies/modules/util.py getPatreonStatus and
// related limits); update here and both the tier cards and the comparison table follow.

export const PATREON_URL = 'https://www.patreon.com/mdblist';

export interface Tier {
	key: string;
	name: string;
	price: string;
	badge?: string;
}

export const tiers: Tier[] = [
	{ key: 'free', name: 'Free', price: '0€' },
	{ key: 'basic', name: 'Basic', price: '1€' },
	{ key: 'standard', name: 'Standard', price: '2€', badge: 'Best value' },
	{ key: 'plus', name: 'Plus', price: '3€' },
	{ key: 'vip5', name: 'VIP 5', price: '5€' },
	{ key: 'vip10', name: 'VIP 10', price: '10€' },
	{ key: 'vip15', name: 'VIP 15', price: '15€' },
	{ key: 'vip20', name: 'VIP 20', price: '20€' },
];

/** true = included, false = not included, number = a limit, string = shown as is. */
export type Cell = boolean | number | string;

export interface Feature {
	label: string;
	href?: string;
	note?: string;
	values: Cell[];
}

export interface FeatureGroup {
	label: string;
	features: Feature[];
}

const SUPPORTERS: Cell[] = [false, true, true, true, true, true, true, true];
const per = (unit: string, values: Cell[]) =>
	values.map((v) => (typeof v === 'number' ? `${v} ${v === 1 ? unit : unit + 's'}` : v));

export const groups: FeatureGroup[] = [
	{
		label: 'Lists',
		features: [
			{ label: 'Dynamic lists', href: '/docs/list_types', values: [4, 10, 30, 40, 60, 150, 200, 300] },
			{ label: 'Static lists', href: '/docs/list_types', values: [4, 20, 60, 80, 120, 300, 400, 600] },
			{ label: 'Liked lists', values: [8, 20, 60, 80, 120, 300, 400, 600] },
			{ label: 'Shared static lists', href: '#shared-lists', values: [1, 5, 7, 10, 15, 20, 30, 50] },
			{ label: 'Collaborators per shared list', values: [1, 3, 3, 4, 5, 7, 10, 15] },
			{ label: 'External lists', href: '/docs/external_lists', values: [1, 4, 10, 20, 30, 50, 100, 150] },
			{ label: 'Trakt lists as external lists', values: SUPPORTERS },
			{ label: 'Feed lists', values: [false, 4, 10, 20, 30, 50, 100, 150] },
			{ label: 'AI lists', values: [false, 2, 4, 6, 10, 20, 30, 40] },
			{ label: 'Max items per list', values: [10000, 30000, 40000, 50000, 70000, 100000, 150000, 150000] },
		],
	},
	{
		label: 'Updates',
		features: [
			{ label: 'New list populated after', values: ['30 min', '5 min', '5 min', '5 min', '5 min', '5 min', '5 min', '5 min'] },
			{ label: 'Lists update every', values: ['24 h', '12 h', '12 h', '12 h', '12 h', '12 h', '12 h', '12 h'] },
			{
				label: 'Priority list updates',
				note: 'Refreshed every 4–5 hours',
				values: per('list', [false, false, 1, 2, 4, 8, 12, 16]),
			},
			{ label: 'Update on edit', values: SUPPORTERS },
			{ label: 'Clone and update lists', values: [false, false, true, true, true, true, true, true] },
			{ label: 'External lists update every', values: ['Week', '24 h', '24 h', '24 h', '24 h', '24 h', '24 h', '24 h'] },
			{
				label: 'Inactivity period',
				href: '#inactivity-period',
				values: ['120 days', 'Never', 'Never', 'Never', 'Never', 'Never', 'Never', 'Never'],
			},
		],
	},
	{
		label: 'Sync & integrations',
		features: [
			{
				label: 'Watchlist sync from external lists',
				values: per('list', [false, 1, 2, 3, 5, 10, 15, 20]),
			},
			{ label: 'Watchlist sync: max items per list', values: [false, 500, 1000, 1500, 2500, 5000, 7500, 10000] },
			{
				label: 'Plex sync',
				href: '/docs/third-party/plex',
				note: 'Trakt scrobbler, ratings and watchlist sync',
				values: SUPPORTERS,
			},
			{ label: 'Plex lists as collections', values: [false, 2, 4, 6, 8, 12, 16, 20] },
			{
				label: 'Radarr & Sonarr',
				href: '/docs/howto/arr_library_sync',
				note: 'Library sync, one-click add, webhook notifications',
				values: SUPPORTERS,
			},
			{ label: 'Telegram notifications', href: '/docs/rss/telegram', values: SUPPORTERS },
			{ label: 'RSS feeds for IFTTT', href: '/docs/rss', values: SUPPORTERS },
		],
	},
	{
		label: 'Features',
		features: [
			{ label: 'Personalized recommendations', values: SUPPORTERS },
			{ label: 'Exclude items from list', values: SUPPORTERS },
			{ label: 'Import from names', href: '/docs/import_from_names', values: SUPPORTERS },
			{ label: 'Favorite cast', values: [20, 35, 50, 75, 100, 200, 300, 500] },
		],
	},
	{
		label: 'List usage stats',
		features: [
			{
				label: 'People, views and syncs per list',
				href: '#list-usage-stats',
				note: 'Your own use left out',
				values: ['7 days', '30 days', '30 days', '30 days', '90 days', '90 days', '90 days', '90 days'],
			},
			{ label: 'Daily graphs and today so far', values: SUPPORTERS },
			{
				label: 'Where syncs come from',
				values: [false, 'By source', 'By source', 'By source', 'Every app', 'Every app', 'Every app', 'Every app'],
			},
			{ label: '12-month graph, trends and sorting', values: [false, false, false, false, true, true, true, true] },
		],
	},
	{
		label: 'Profile',
		features: [
			{ label: 'Custom site theme', values: [false, 'Main colours', 'Main colours', 'Main colours', 'All colours', 'All colours', 'All colours', 'All colours'] },
			{
				label: 'Profile cosmetics',
				note: 'Frames, name styles and effects',
				values: [false, false, false, false, true, true, true, true],
			},
		],
	},
	{
		label: 'API',
		features: [
			{ label: 'API requests per day', href: '/docs/api', values: [1000, 10000, 25000, 100000, 250000, 500000, 1000000, 1500000] },
		],
	},
];

/** Headline numbers for the tier cards. */
export const highlights: { label: string; values: Cell[] }[] = [
	{ label: 'dynamic lists', values: groups[0].features[0].values },
	{ label: 'static lists', values: groups[0].features[1].values },
	{ label: 'API calls / day', values: groups.find((g) => g.label === 'API')!.features[0].values },
];

export const extras = [
	'iCal calendar feed and Blu-ray.com physical release dates on the Calendar',
	'Notifications when items are added to or removed from your lists',
	'More FlixPatrol providers and countries for external lists',
	'Refresh data button on movie and show pages',
	'Pin a custom backdrop on titles',
	'Choose how often each list refreshes: every 12 hours, daily, weekly or monthly',
	'Append all items from another list to a static list',
	'Change a list’s URL, while its old URLs keep working',
];
