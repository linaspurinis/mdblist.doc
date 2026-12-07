---
title: Sort order
description: How ascending and descending work on MDBList, in list pages, search, /json exports and the API.
sidebar:
  label: Sort order
---

MDBList sorts every field in its **natural order**. `asc` always puts the top of a field first: the highest score, the newest release, the most popular title, A before Z. `desc` turns that order around.

This is the same everywhere: list pages and search on the website, `/json` list exports, and the [API](/docs/api).

:::caution[Not plain ascending and descending]
In MDBList, `asc` is not "smallest value first". `sort=score&order=asc` returns the **best**-scored titles first, not the worst. If a list you request through the API or `/json` comes back upside down, swap `asc` and `desc`.
:::

## The sort arrow

On the website, the arrow next to the sort menu shows the direction:

- **↓** is `asc`: the field's natural order, from the top down.
- **↑** is `desc`: the same order, reversed.

## Natural order of each field

| Sort | Field | `asc` (↓) shows first |
|---|---|---|
| Rank | `rank` | the list's own order, #1 first |
| Title | `title`, `sort_title` | A → Z |
| Score, Score (average) | `score`, `score_average` | highest score |
| IMDb Rating, Letterboxd, MyAnimeList, RogerEbert, Tomatometer, Popcornmeter, Metascore | `imdbrating`, `letterrating`, `myanimelist`, `rogerebert`, `rtomatoes`, `rtaudience`, `metacritic` | highest rating |
| IMDb Votes, Letterboxd Votes | `imdbvotes`, `lettervotes` | most votes |
| IMDb Popular, TMDb Popular, JustWatch Rank | `imdbpopular`, `tmdbpopular`, `jwrank` | most popular (rank 1) |
| Release Date, Digital Release | `released`, `releasedigital` | newest |
| Last Air Date, Next Air Date (TV) | `last_air_date`, `next_air_date` | latest date |
| Date Added | `added` | most recently added |
| Watched Date | `watched` | most recently watched |
| Rating (your own) | `rating` | highest rating |
| Budget, Revenue, Runtime | `budget`, `revenue`, `runtime` | largest |
| Custom Order | `usort` | your order, first item first |
| Random | `random` | a random order either way |

Titles with no date, such as an unreleased film with no release date, stay at the end in both directions.

## When you don't pick a sort

A list fetched without sort parameters comes back in its own order, the `rank` field, which follows the sort saved on the list. Saving a [Custom Order](/docs/lists/managing#custom-order) makes that order the list's default.

## In URLs and the API

- **`/json` exports** take `sort` and `sortorder`, for example `https://mdblist.com/lists/<user>/<list>/json?sort=released&sortorder=asc` for the newest releases first.
- **The API** takes `sort` and `order` (`sortorder` works too), for example `sort=tmdbpopular&order=asc` for the most popular titles first. See the [API documentation](https://api.mdblist.com/docs/) for the fields each endpoint supports.

Radarr and Sonarr read lists without sort parameters, so they get the list's own order.
