---
title: Import & export
description: Bring your history, ratings, watchlist and lists from Trakt, TV Time, IMDb, WeTrakr or SIMKL, and export or back up your MDBList data.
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
**SIMKL** | Nothing: click **Authenticate with SIMKL** | Watchlist, ratings, dropped and on-hold shows, and current watched state

### Good to know

- **Static list limit:** imported lists count toward it. Lists that don't fit are skipped, and the import tells you how many. Delete some lists or upgrade your [supporter tier](/docs/supporter), then import again.
- **Matching:** titles are matched by ID where the export has one (IMDb, TMDb). TV Time movies are matched by title and year, so a few may be skipped.
- **Ratings:** imported ratings replace your MDBList rating for the same title. Nothing is deleted.
- **Daily limit:** imports share a daily limit. If you reach it, try again the next day.
- **Large Trakt exports** that are split across several files are fully supported. If an older import looks incomplete, run it again.

## Import a list of titles

To turn a plain list of movie or show names into an MDBList list, use [Import from Names](/docs/import_from_names).

## Export your watch history

Under [Preferences → Data & Privacy](https://mdblist.com/preferences/#data-privacy), you can export your watch history as compressed JSON with TMDb IDs.

- The export is prepared in the background.
- The download is available for 7 days.
- You can export once every 30 days.

## Back up and restore

Backups are for restoring your history on MDBList, not for taking it elsewhere.

- **Backup Watch History** saves a snapshot of your current history.
- One backup is kept at a time, and it expires after 7 days.
- **Restore from Backup** puts that snapshot back.

## Keep syncing instead

If you still use another tracker, a sync tool may suit you better than a one-time import. [CrossWatch](/docs/third-party/community) and several community apps keep MDBList in sync with Trakt, Simkl, Plex, Jellyfin and Emby.
