---
title: MDBList API
description: The MDBList REST API, API keys, OAuth apps and request limits.
sidebar:
  label: API
---

The MDBList API gives access to lists, ratings and metadata, and to your own watchlist, history, ratings and collection. The [Reeel](/docs/third-party/reeel) app uses the same documented API.

- **Endpoint:** [https://api.mdblist.com](https://api.mdblist.com)
- **Documentation:** [https://api.mdblist.com/docs/](https://api.mdblist.com/docs/)
- **Usage rules:** building a public website or app, or showing ratings to other people? Read [API usage & attribution](/docs/api_usage) first.

## Getting access

### API key

Get your free API key from [Preferences → API](https://mdblist.com/preferences/#api). Use it for your own scripts and self-hosted tools.

### OAuth apps

If you're building an app other people sign in to, register it in the [developer portal](https://mdblist.com/developer/). Users then authorise your app with their MDBList account instead of pasting an API key. Device-code sign-in is supported for TVs and other devices without a keyboard. Users can see and revoke connected apps in Preferences. See [API usage & attribution](/docs/api_usage) for what apps may do with the data.

## Limits

Requests per day depend on your [supporter tier](/docs/supporter):

Tier | Free | Basic | Standard | Plus | VIP 5 | VIP 10 | VIP 15 | VIP 20
--- | --- | --- | --- | --- | --- | --- | --- | ---
Requests per day | 1,000 | 10,000 | 25,000 | 100,000 | 250,000 | 500,000 | 1,000,000 | 1,500,000

- **Short-term limits:** on every tier, requests are also limited to 1,000 reads and 300 writes per 5 minutes.
- **Shared quota:** limits are per account, shared by all your API keys and OAuth apps, including catalog refreshes from the [Stremio addon](/docs/third-party/stremio).
- **Usage report:** [Preferences → API](https://mdblist.com/preferences/#api) shows today's usage for each app, so you can spot one that uses more than expected.

## Highlights

- **Sync endpoints:** watchlist, watched history, ratings and collection. Collection entries can carry media info (resolution, HDR, audio, channels, 3D) and several copies per title, in a Trakt-compatible format.
- **Lists:** user lists, external lists and official charts (`/lists/official`), plus `/lists/user/membership` to check which of your static lists contain a title.
- **Favorites:** `/favorites/items` returns your favorite movies and shows, in your own order.
- **Notes:** `/notes` reads and writes your private notes on movies and shows.
- **Genre filters:** `filter_genre` and `filter_genre_exclude` work on lists, watchlist and favorites, for example to split anime from other shows.
- **Pagination:** use cursor-based pagination (`cursor` and `limit`, up to 1,000 per page) for new integrations. Offset and page pagination still work but are deprecated.
- **Smaller responses:** `extended=ids_only` returns lightweight TMDb ID snapshots.
- **Extras:** `append_to_response=poster` for list artwork, and awards data on titles.

See the [API documentation](https://api.mdblist.com/docs/) for every endpoint.

[Support MDBList on Patreon](https://www.patreon.com/mdblist)
