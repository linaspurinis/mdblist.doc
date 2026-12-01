---
title: Plex webhook scrobbling
description: Use Plex Pass webhooks to send what you watch and rate in Plex to MDBList as it happens.
sidebar:
  label: Plex webhook scrobbling
  order: 4
  badge:
    text: Supporter
    variant: caution
---

:::note[Supporter feature]
This feature is available to [supporters](/docs/supporter).
:::

Plex can send an event to MDBList every time you start, pause, finish or rate something. MDBList records it in your watch history and ratings and keeps Up Next current. This uses [Plex Pass](https://www.plex.tv/plex-pass/) webhooks.

:::tip
Most people should use [Plex Sync](/docs/third-party/plex) instead. It connects to your server directly and also syncs your existing history, ratings, library and watchlist. Webhooks only send new events from the moment you set them up.
:::

## Set up the webhook

1. On MDBList, go to [Preferences](https://mdblist.com/preferences/#plex_scrobbler), generate a webhook URL and copy it.

   ![](/assets/images/plex_scrobbler.png)

2. In your Plex Media Server settings, open **Webhooks**, click **Add Webhook**, paste the URL and click **Save Changes**.

   ![](/assets/images/plex_webhook.png)

3. Under **General**, make sure **Push Notifications** are enabled.

   ![](/assets/images/plex_push.jpg)

4. Under **Network**, make sure **Webhooks** are enabled.

   ![](/assets/images/plex_webhooks.jpg)

## Options

- **Ignore Live TV & DVR:** skip events from `tv.plex.xmltv`.
- **Only some Plex users:** list the Plex user names to skip, separated by commas.
- **Only selected libraries:** scrobble only from the libraries you choose.

Webhooks can't send data to Plex or import your past history. For that, use [Plex Sync](/docs/third-party/plex).
