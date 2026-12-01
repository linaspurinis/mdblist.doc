---
title: Trakt
description: What still works with Trakt after Trakt blocked MDBList's API access, and how to move your Trakt data to MDBList.
sidebar:
  order: 20
---

<img src="/assets/images/trakt.svg" alt="Trakt" width="320"/>

:::caution[MDBList no longer syncs with Trakt]
In September 2026 Trakt blocked MDBList from using its API. Since then MDBList can't sign you in with Trakt or sync anything with your Trakt account: watchlist, watch history, ratings, collection and lists.
:::

## What still works

- **Trakt lists as [external lists](/docs/external_lists#trakt).** Public Trakt lists and Trakt official lists can be added as external lists. This is a supporter feature, and these lists refresh every 48 hours.
- **Trakt charts in [Popular Lists](/docs/popular_lists).** Trending, Popular, Anticipated, Weekend Box Office and the Most Watched, Most Played and Most Collected charts are still refreshed daily.
- **Trakt ratings** are still shown on titles and can be used as a search filter.

Trakt collections and favorites can no longer be added as external lists, and the Trakt "Most Recommended" charts are retired.

## Move your Trakt data to MDBList

You don't need a Trakt connection to bring your data over:

1. Export your data from Trakt with Trakt's own export tool. You'll get a `.zip` file.
2. On MDBList, open [Preferences → Third-Party Imports](https://mdblist.com/preferences/#third-party-imports) and upload the file under **Import from Trakt Export File**.

MDBList imports your watchlist, ratings, collection, watched state, watch history and lists. Lists count toward your static list limit. See [Import & export](/docs/import_export) for the other services you can import from.

## Signing in

Trakt sign-in no longer works. If Trakt was your only sign-in method, add another one under [Preferences → Accounts](https://mdblist.com/preferences/#accounts). See [Account & sign-in](/docs/account) for the options.

## Keep using Trakt alongside MDBList

[CrossWatch](/docs/third-party/community) is a self-hosted sync engine that keeps MDBList, Trakt, Plex, Jellyfin, Emby, Simkl and others in step. Several community apps also support both MDBList and Trakt.
