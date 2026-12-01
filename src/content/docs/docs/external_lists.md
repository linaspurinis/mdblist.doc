---
title: External Lists
sidebar:
  order: 6
---

You can import lists into mdblist.com from external sources. After import, they are available in your External Lists section, can be selected in the Popular lists dropdown, and can be used in Search filters.

External lists are different from liked lists. A liked list is another MDBList user's list that you follow. An external list is parsed from a source outside MDBList, such as IMDb, Letterboxd, Rotten Tomatoes, JustWatch, FlixPatrol, Trakt, a Plex Watchlist or an RSS feed.

External lists update automatically on the schedule available for your account. They can also be used as a source for [Feed Lists](/docs/list_types#feed-lists), which append newly discovered items during refresh, and supporters can sync new items from an external list straight to their [watchlist](#watchlist-sync).

## Supported External Lists

### IMDb

Type | URL
--- | ---
IMDb List | https://www.imdb.com/list/**list-id**
IMDb Search | https://www.imdb.com/search/**list-type**?**search-params**
IMDb Chart | https://www.imdb.com/chart/**chart-name**
IMDb Watchlist | https://www.imdb.com/user/**user**/watchlist
IMDb Ratings | https://www.imdb.com/user/**user**/ratings
IMDb Coming Soon | https://www.imdb.com/movies-coming-soon
IMDb Calendar | https://www.imdb.com/calendar
IMDb Interest (franchise) | https://www.imdb.com/interest/**in0000248**

### Trakt

:::note[Supporters only]
Adding Trakt lists is a supporter feature. MDBList reads them from Trakt's public website with a tight request budget, so they refresh every 48 hours.
:::

Type | URL
--- | ---
Trakt List | https://trakt.tv/users/**user**/lists/**list-name**
Trakt Official List | https://trakt.tv/lists/official/**list-name**

Trakt collections and favorites can no longer be added. See [Trakt](/docs/third-party/trakt) for what changed.

### Letterboxd

Type | URL
--- | ---
Letterboxd List | https://letterboxd.com/**user**/list/**list-name**
Letterboxd Watchlist | https://letterboxd.com/**user**/watchlist
Letterboxd Watched | https://letterboxd.com/**user**/films

### Rotten Tomatoes

Type | URL
--- | ---
RottenTomatoes Editorial | https://editorial.rottentomatoes.com/guide/**list-name**
RottenTomatoes Top | https://www.rottentomatoes.com/top/bestofrt/**list-name**
RottenTomatoes Browse | https://www.rottentomatoes.com/browse/[**tv_series_browse**, **movies_at_home**, **movies_in_theaters**, **movies_coming_soon**]/**parameters**

### Streaming Services

Type | URL
--- | ---
JustWatch Provider | https://justwatch.com/**country**/provider/**provider-name**
JustWatch Charts | https://justwatch.com/**country**/streaming-charts
Plex Watchlist | https://rss.plex.tv/**{uuid}**
UnoGS (Netflix) | https://unogs.com/search/?**query-params**
FlixPatrol Top 10 | https://flixpatrol.com/top10/**provider**/ or https://flixpatrol.com/top10/**provider**/**country**/

### Other Lists

Source | URL
--- | ---
[A Good Movie to Watch](https://agoodmovietowatch.com) | https://agoodmovietowatch.com/**genre**\|**mood**/**list-type**
[BestSimilar](https://bestsimilar.com) | https://bestsimilar.com/tag/**tag-name**
[Steven Lu Popular movies](https://github.com/sjlu/popular-movies) | https://popular-movies-data.stevenlu.com/**list-name**.json
[MUBI](https://mubi.com/lists/) | https://mubi.com/lists/**list-name**
[NZBgeek](https://nzbgeek.info) RSS Feed | https://api.nzbgeek.info/**params**
[omgwtfnzbs](https://omgwtfnzbs.me) RSS Feed | https://rss.omgwtfnzbs.me/**params**
[rlsbb.cc](https://rlsbb.cc) Movies RSS | https://rlsbb.cc/category/movies/**category-name**/feed
[TelevisionStats](https://televisionstats.com) | https://televisionstats.com/[**top**, **topmovies**]
[Vuniper](https://vuniper.com) | https://vuniper.com/movies/[**web**, **upcoming**, **theaters**, **popular**, **bluray**, **anime**, **top100**, **trailers**]

Found an interesting list that isn't supported? Let us know on [Discord](https://discord.gg/bDWQb3mGkr).

### FlixPatrol providers and countries

FlixPatrol lists come from the official FlixPatrol API, so only Top 10 URLs are supported.

- **Free accounts:** Netflix, Disney+, HBO, Apple TV+ and Amazon Prime, for World and the United States.
- **Supporters:** more than 20 providers (including Hulu, Paramount+, Peacock, Crunchyroll, Viaplay and SkyShowtime) and many more countries.

## Watchlist sync

Supporters can sync any external list to their watchlist. Click the **Watchlist** button on the list and choose whether to also add the items already on it.

- **One-way:** new items on the external list are added to your watchlist. Removing an item on either side doesn't affect the other.
- **Limits:** the number of synced lists and the maximum items per list depend on your [supporter tier](/docs/supporter).

## Ready-made lists

Many charts are already available without adding anything: see [Popular Lists](/docs/popular_lists).
