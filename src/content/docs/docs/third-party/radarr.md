---
title: Radarr & Sonarr
description: Add MDBList lists to Radarr and Sonarr, and keep your library in sync with MDBList Arr.
sidebar:
  order: 6
---

<img src="/assets/images/radarr.webp" alt="Radarr" width="260"/>

## Add a list to Radarr or Sonarr

Any MDBList list can feed Radarr (movies) or Sonarr v4 (shows).

1. Open the list on MDBList and copy its URL.
2. In Radarr or Sonarr, go to **Settings → Import Lists** (**Settings → Lists** in older versions), click **+** and choose **Custom List** (under **Advanced List**).
3. Paste the URL, then test and save.

![Add List to Radarr](</assets/images/radarr_add.png>)

For a step-by-step guide with screenshots, see [Add an MDBList list to Radarr](/docs/howto/mdblist_to_radarr).

Using MDBList lists directly in Radarr or Sonarr counts as activity, so lists on a free account don't hit the [inactivity period](/docs/supporter#inactivity-period).

## MDBList Arr

:::note[Supporter feature]
Library sync and one-click add are available to [supporters](/docs/supporter). Adding MDBList lists to Radarr and Sonarr as custom lists is free.
:::

[MDBList Arr](https://github.com/linaspurinis/mdblistarr) is the official self-hosted companion for Radarr, Sonarr and Plex.

- **Library sync (Radarr / Sonarr → MDBList):** see what's already in your library on MDBList and filter by it.
- **Add media (MDBList → Radarr / Sonarr):** add movies and shows with one click from MDBList or the [Reeel](/docs/third-party/reeel) app.
- **Plex poster badges:** add MDBList score and age-rating badges to your Plex posters. Each badge can be turned on separately.
- **Audience Rating sync:** copy the MDBList score to Plex's Audience Rating so you can sort your library by it.
- **Reset to original:** restore the original posters and ratings at any time.

Run it with Docker: [hub.docker.com/r/linaspurinis/mdblistarr](https://hub.docker.com/r/linaspurinis/mdblistarr). See [Radarr & Sonarr library sync](/docs/howto/arr_library_sync) for setup, including the webhook option.

## Notifiarr

[Notifiarr](/docs/third-party/notifiarr) also integrates MDBList with Radarr and Sonarr, and adds Discord notifications.
