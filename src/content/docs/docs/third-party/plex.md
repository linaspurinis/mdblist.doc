---
title: Plex
description: Plex Sync connects MDBList directly to your Plex server for scrobbling, two-way sync and lists as collections.
sidebar:
  order: 2
  badge:
    text: "★"
    variant: caution
---

<img src="/assets/images/plex.png" alt="Plex" width="140"/>

:::note[Supporter feature]
Plex Sync is available to [supporters](/docs/supporter).
:::

Plex Sync is MDBList's own integration with your Plex server. Nothing needs to be installed.

Feature | Direction
--- | ---
Live scrobbling | Plex → MDBList
Watch status and history | Two-way
Ratings | Two-way
Library (collection), with media info such as 4K, HDR and audio | Plex → MDBList
Watchlist | Two-way
Lists as collections or playlists | MDBList → Plex

## Set up

1. Open [Preferences → Plex Sync](https://mdblist.com/preferences/#plex) and click **Connect Plex**.
2. Pick your server. If you use Plex Home, choose which home user to sync.
3. Under **Sync Options**, turn on what you want: **Watchlist**, **Ratings**, **Library** and **Watch History**. Then click **Save Options**.
4. Use **Test Your Connection** to check that MDBList can reach your server.

![Plex Sync settings in Preferences](/assets/images/v2/pref_plex.webp)

:::caution[Server must be reachable]
Everything except watchlist sync needs MDBList to reach your Plex server directly. If it can't, only watchlist sync runs. You can enter a custom server URL in Preferences if Plex reports the wrong address.
:::

## Lists as collections

Choose which MDBList lists to push to Plex as collections. Turn on **Sync List as Playlist** if you'd rather get playlists. How many lists you can sync depends on your [supporter tier](/docs/supporter).

![Plex](</assets/images/plex_collection_sync.png>)

## Webhooks

If you can't let MDBList reach your server, Plex Pass webhooks can still send new plays and ratings. See [Plex webhook scrobbling](/docs/howto/plex_scrobbler).

## More Plex tools

- **[MDBList Arr](/docs/third-party/radarr):** adds MDBList score and age-rating badges to your Plex posters, and can copy the MDBList score into Plex's Audience Rating so you can sort by it.
- **[Kometa](/docs/third-party/kometa)** and **[UMTK](/docs/third-party/community):** build collections and overlays from MDBList lists.
