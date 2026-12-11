---
title: API usage & attribution
description: Which MDBList API setups are allowed, when a VIP 20 developer account is required, and the caching and attribution rules for showing ratings.
sidebar:
  label: API usage & attribution
---

This page explains how you may use the [MDBList API](/docs/api) in your own tools, apps and websites. Find the setup that matches yours below. If none fits, [contact us](#questions-and-other-setups) before you launch.

Setup | Whose API key | Cost
--- | --- | ---
[Personal use](#personal-and-household-use) | Your own | Free, or your supporter tier
[Apps where users sign in to MDBList](#apps-where-each-user-connects-their-own-account) | Each user's own | No fee
[Showing ratings to the public](#showing-ratings-to-the-public) | One developer-owned key on your backend | VIP 20 supporter tier

All setups are subject to the published [request limits](/docs/api#limits) of the account whose key or sign-in is used.

## Personal and household use

You may use your own MDBList account and API key, on the free plan or any supporter tier, for scripts, self-hosted tools and private apps used by you and your household. No developer subscription is required.

- Caching results locally, in memory or on disk, for up to **7 days** is fine.
- Fetch data when it's needed (for example, when a title's details are opened) and reuse cached results rather than refreshing everything on a schedule.
- If you later distribute the app publicly or monetize it, one of the setups below applies. [Contact us](#questions-and-other-setups) if you're unsure which.

## Apps where each user connects their own account

Apps where each user signs in with their own MDBList account are allowed, including paid and commercial apps. This covers watchlists, history, ratings, collection, scrobbling, lists and any other documented endpoint.

- Register your app in the [developer portal](https://mdblist.com/developer/). There's no fee and no separate agreement.
- Each user must explicitly authorise your app with [OAuth](/docs/api#oauth-apps), or enter their own API key.
- Requests count against the connected user's own limits. Your app doesn't get extra quota.
- Make it clear to users that they are connecting to MDBList.
- Don't ship a shared API key inside your app. All its users' requests would count against one account and quickly hit its limits.

If your app also shows ratings to users who haven't connected an MDBList account, the next section applies to that part.

## Showing ratings to the public

Public websites and apps that show MDBList ratings to people who don't have their own MDBList account need a developer-owned MDBList account on the **VIP 20** [supporter tier](/docs/supporter). This includes sites and apps supported by ads, subscriptions or in-app purchases. The free plan doesn't cover this use, and we don't offer free commercial exceptions.

With VIP 20 you may show the ratings and vote counts the API returns, subject to [third-party rights](#third-party-data-and-logos). Your setup must meet these requirements:

- **Central backend.** All MDBList requests come from your own server, using your developer-owned API key. Your apps and visitors' browsers request data from your backend, never from MDBList directly. Keep the key server-side and don't put it in distributed apps.
- **One shared cache.** Your backend keeps one cache shared by all users and refreshes each title **no more than once every 48 hours**. Instance, CDN and on-device caches can be added on top, but they must not cause the same title to be fetched separately for different users or instances.
- **Combined requests.** When several users ask for the same uncached title at the same time, make a single MDBList request for it.
- **Attribution.** Show **"Data via MDBList"** with a link to [mdblist.com](https://mdblist.com) wherever ratings appear. You can show links to the original rating sources alongside it.
- **No redistribution.** Use the data within your own product. Don't resell API access or offer the data as a separate API or dataset.

To get started, subscribe to VIP 20 on [Patreon](https://www.patreon.com/mdblist) and link it to the MDBList account that owns your backend's API key. The higher limits apply automatically. Usage stays within the published VIP 20 limits.

### Your own scores

You may calculate and show your own score or ranking from the ratings and vote counts the API returns. Label it clearly as your product's own score, and say which sources it is based on.

### Caching

The 48-hour rule sets a minimum time between refreshes; it doesn't set a maximum. It also doesn't give you any extra right to keep or redistribute third-party data beyond what those providers allow.

## Third-party data and logos

MDBList brings together ratings from providers such as IMDb, Rotten Tomatoes, Metacritic, Letterboxd and Trakt. **MDBList can't grant permissions on behalf of these providers.** Using our API, on any tier, doesn't give you a licence from them.

Check each provider's requirements yourself, especially for public display, derived scores and the use of their names and logos. Identify individual rating sources wherever you show their ratings.

## Questions and other setups

If your setup isn't covered here, or you're not sure which case applies, contact us on [Discord](https://discord.gg/bDWQb3mGkr) before launching. Describe what you're building, who will use it, and how it will call the API.
