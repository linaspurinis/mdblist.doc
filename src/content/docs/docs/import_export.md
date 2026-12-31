---
title: Import & export
description: Bring your history, ratings, watchlist and lists from Trakt, TV Time, IMDb, WeTrakr, Letterboxd or SIMKL, and export or back up your MDBList data.
---

## Import from another service

All imports are under [Preferences → Third-Party Imports](https://mdblist.com/preferences/#third-party-imports). You don't need an active connection to the other service: for most of them you upload the export file they give you.

![Third-Party Imports in Preferences](/assets/images/v2/pref_imports.webp)

Service | What to upload | What's imported
--- | --- | ---
**Trakt** | The `.zip` from Trakt's own data export | Watchlist, ratings, collection, watched state, watch history and lists
**TV Time** | The `.zip` TV Time emails you after a GDPR data request | Watched episodes and movies, watch history, "watch later", dropped and paused shows, and lists
**IMDb** | Your Ratings or Watchlist CSV (from **Export** on the IMDb desktop site), or the `.zip` from an IMDb data request | Ratings, watchlist and lists; optionally mark rated titles as watched on the date you rated them
**WeTrakr** | The `.zip` from WeTrakr's data export | Watched movies and episodes, history, planned titles (as your watchlist), dropped and on-hold shows, ratings, lists and favorite people
**Letterboxd** | The `.zip` from **Settings → Data → Export your data** on Letterboxd | Watched films, diary (as watch history), ratings, watchlist and lists, plus your favorite and liked films (as favorites); optionally your reviews
**SIMKL** | Nothing: click **Authenticate with SIMKL** | Watchlist, ratings, dropped and on-hold shows, and current watched state

### Letterboxd details

- **Ratings:** half stars become a 1–10 rating, so 3.5 stars is 7.
- **Lists:** they arrive as private static lists. Importing again adds them again.
- **Favorites:** your profile's favorite films come first, then your liked films, up to your account's favorites limit. If some liked films don't fit, all of them are also saved in a private **Letterboxd Likes** list.
- **Reviews:** tick the box before uploading to post them as comments on each title. They're public and keep their original date. Links are removed, and long reviews are cut to 2,000 characters. Spoilers aren't marked, because the export doesn't say which reviews have them.

### Good to know

- **Static list limit:** imported lists count toward it. Lists that don't fit are skipped, and the import tells you how many. Delete some lists or upgrade your [supporter tier](/docs/supporter), then import again.
- **Matching:** titles are matched by ID where the export has one (IMDb, TMDb). TV Time movies and Letterboxd films are matched by title and year, so a few may be skipped.
- **Ratings:** imported ratings replace your MDBList rating for the same title. Nothing is deleted.
- **Daily limit:** imports share a daily limit. If you reach it, try again the next day.
- **Large Trakt exports** that are split across several files are fully supported. If an older import looks incomplete, run it again.

## Import a list of titles

To turn a plain list of movie or show names into an MDBList list, use [Import from Names](/docs/import_from_names).

## Export your data

Under [Preferences → Data & Privacy](https://mdblist.com/preferences/#data-privacy), you can export your data as compressed JSON to download and keep.

- **Included:** watch history and progress, rewatches, ratings, watchlist, library, dropped and on-hold shows, favorites, [notes](/docs/discover/titles#private-notes), lists, liked lists and comments.
- **Not included:** the items of dynamic and external lists (you get their settings and links), watch data of titles without a TMDb ID, and your profile and preferences.
- The export is prepared in the background, and the download is available for 7 days.
- You can export once every 30 days, or every 7 days as a [supporter](/docs/supporter).

## Back up and restore

Backups are for restoring your data on MDBList, not for taking it elsewhere.

- **Create Backup** saves a snapshot of your watch history and progress, rewatches, ratings, watchlist, library, dropped and on-hold shows, favorites and notes. Lists, comments and preferences aren't backed up.
- One backup is kept at a time, and it expires after 7 days.
- **Restoring** merges the snapshot into your current data. It doesn't replace what you've added since.

## Keep syncing instead

If you still use another tracker, a sync tool may suit you better than a one-time import. [CrossWatch](/docs/third-party/community) and several community apps keep MDBList in sync with Trakt, Simkl, Plex, Jellyfin and Emby.
