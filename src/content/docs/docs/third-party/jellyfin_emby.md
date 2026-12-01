---
title: Jellyfin & Emby
description: Official MDBList plugins for Jellyfin and Emby with live scrobbling and two-way sync.
sidebar:
  order: 3
---

The official MDBList plugins scrobble what you watch as it happens and keep MDBList and your server in sync.

Feature | Direction
--- | ---
Live scrobbling | Server → MDBList
Watch status | Two-way, including changes made on other devices
Ratings | Two-way
Library (collection) | Server → MDBList, including removed items

## Jellyfin

1. In Jellyfin, go to **Dashboard → Plugins → Repositories → Add Repository** and paste:
   ```
   https://raw.githubusercontent.com/MDBList/jellyfin-plugin-mdblist/gh-pages/manifest.json
   ```
2. Go to **Dashboard → Plugins → Catalog**, find **MDBList** and install it.
3. Restart Jellyfin.
4. Go to **Dashboard → Plugins → My Plugins → MDBList** to connect your account and choose what to sync.

Source and issues: [github.com/MDBList/jellyfin-plugin-mdblist](https://github.com/MDBList/jellyfin-plugin-mdblist)

## Emby

Emby has no plugin repository, so you install the plugin by hand.

1. Download the latest `emby-plugin-mdblist-*.zip` from the [Releases page](https://github.com/MDBList/emby-plugin-mdblist/releases) and extract it. You'll get a single `Emby.Plugin.MDBList.dll`.
2. Copy it into your Emby Server's **plugins** folder (for example `/config/plugins` in the official Docker image).
3. Restart Emby Server.
4. Go to **Dashboard → Plugins → MDBList** to connect your account and choose what to sync.

Source and issues: [github.com/MDBList/emby-plugin-mdblist](https://github.com/MDBList/emby-plugin-mdblist)

## Sync safety

The plugins handle bad or incomplete reads carefully, so a temporary server or API problem doesn't wipe your watchlist, history, collection or ratings. If a sync error is detected, you'll see a warning in MDBList Preferences.

## Lists as collections and more

These community tools also work with Jellyfin and Emby:

- **[ACdb.tv](https://acdb.tv):** sync MDBList lists to collections.
- **[Moonfin](https://moonfin.io):** a client for TVs and more, with MDBList ratings and your lists as home-screen rows.
- **[CrossWatch](https://github.com/cenodude/CrossWatch):** keep several trackers and servers in sync.

See [Community apps](/docs/third-party/community).
