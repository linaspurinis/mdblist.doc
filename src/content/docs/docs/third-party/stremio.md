---
title: Stremio
description: "The official MDBList Stremio addon: your watchlist, Up Next and lists as catalogs, with activity sync back to MDBList."
sidebar:
  order: 5
---

<img src="/assets/images/stremio.png" alt="Stremio" width="320"/>

## Official MDBList addon (beta)

The MDBList addon brings your library into Stremio and other compatible apps, such as Nuvio. No third-party addon is needed.

Catalog or sync | What it does
--- | ---
Watchlist | Movies and shows to watch, as separate rows
Up Next | Your in-progress shows; click one to jump to the next episode
Continue Watching | Movies paused on any device
Your lists | Any of your dynamic, static, AI or feed lists, plus lists you've liked, in the order you choose
Playback and watched sync (early access) | Scrobbles and watched/unwatched status from Stremio to MDBList
Library → Collection (early access) | Your Stremio Library becomes your MDBList collection

### Set up

![Stremio integration settings in Preferences](/assets/images/v2/pref_stremio.webp)

1. Open [Preferences → Stremio integration](https://mdblist.com/preferences/#stremio) and click **Choose lists**.
2. Optionally turn on activity sync to send playback and library changes to MDBList.
3. Click **Generate Addon URL**, then **Install in Stremio**. In Stremio Web or Nuvio (Settings → Addons) you can paste the URL instead.

Changed your lists later? Reinstall from the same URL.

:::note
Catalog refreshes count toward your daily [API limit](/docs/api). Activity sync currently works with Stremio 5 Desktop and Stremio Web.
:::

### Legacy integration

The older Stremio integration is still available under **Legacy** in the same Preferences section if you prefer it.

## Community addons

- [AIOMetadata](https://aiometadata.elfhosted.com/): metadata addon with a choice of sources.
- [SyncriBullet](https://56bca7d190fc-syncribullet.baby-beamup.club): syncs your watchlist with other services.
- [MediaFusion](https://mediafusion.elfhosted.com/configure): addon for Stremio and Kodi with MDBList list support.
