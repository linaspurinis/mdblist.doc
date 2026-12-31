---
title: Tracking what you watch
description: Watch history, ratings, watchlist and collection on MDBList, and the ways they get recorded.
sidebar:
  label: Watch history & ratings
  order: 1
---

Everything personal lives in your **Dashboard**: Overview, Up Next, Watchlist, History, Ratings, Collection, Stats and Achievements. The same data is available in the [Reeel](/docs/third-party/reeel) app and through the [API](/docs/api).

## How watches get recorded

- **By hand** on any movie, show, season or episode page, on the web or in Reeel.
- **Automatically** from your media server or player: [Plex](/docs/third-party/plex), [Jellyfin and Emby](/docs/third-party/jellyfin_emby), [Kodi](/docs/third-party/kodi), [Stremio](/docs/third-party/stremio), and [community apps](/docs/third-party/community) such as Nuvio.
- **By importing** your history from Trakt, TV Time, IMDb, WeTrakr, Letterboxd or SIMKL. See [Import & export](/docs/import_export).

## Watch history

- **Custom date:** when marking something watched, you can choose the date.
- **Watch again:** log another play of something you've already seen. To go through a whole show again with its own progress, [start a rewatch](/docs/tracking/up_next#rewatching-a-show).
- **Disable rewatch history:** turn this on in Preferences, under **Stats & History**, to keep your first watch. While a movie or episode is marked watched, watching it again adds no play and keeps its watched date. Episodes you watch as part of a rewatch are still logged.
- **Remove a single watch** from your full history page.
- **Specials:** optionally track special episodes. They get their own section in Up Next instead of being mixed in.
- **TVDB numbering:** if you prefer TVDB episode order, turn it on in Preferences. It's used across the site and Reeel, including Up Next and the episode rating matrix. Anime episodes are mapped between TMDb and TVDB even where the two split seasons differently.

## Ratings

- **Half stars:** rate movies, shows, seasons and episodes from 1 to 10 in 0.5 steps. Click either half of a star, use − / +, or swipe on mobile.
- **Rated date:** click **Change** under the stars (or the date under a poster on your Ratings page) and pick Today, First watched, or any date since release.
- **Comment while rating:** the rate dialog can post a comment to the title's discussion.
- **Share cards:** generate an image of your rating to share.
- **Compare:** see how your ratings match anyone else's. See [Stats & achievements](/docs/tracking/stats#compare-ratings).

## Watchlist

Add titles from any page, or fill it automatically:

- **[Watchlist sync from external lists](/docs/external_lists#watchlist-sync)** (supporters).
- **Plex watchlist** two-way sync with [Plex Sync](/docs/third-party/plex).
- **Franchises:** add every unwatched film in a franchise in one click. See [Franchises](/docs/discover/franchises).

## Collection

Your collection records what you own, and which version: resolution, HDR, audio format, channels and 3D (for example **4K · Dolby Vision · TrueHD 7.1**). Several versions of the same title, such as a 4K remux and a 1080p copy, are kept separately.

Collections are filled by library sync from Plex, Jellyfin, Emby, Kodi, Stremio and [MDBList Arr](/docs/third-party/radarr), or through the API.
