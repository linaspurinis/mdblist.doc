---
title: Hide titles you're not interested in
description: Keep a "Not interested" list and leave its titles out of your dynamic lists, searches, and lists you follow from other members.
sidebar:
  label: Hide titles you don't want
---

Some titles you'll never watch keep showing up: in your own lists, in search results, and in lists other members make that you use in Radarr, Sonarr, Stremio or Plex. You can't remove them from someone else's list, but you can keep one list of titles you're not interested in and leave it out of every list you build.

It takes three steps:

1. Make a **Not interested** static list and add titles to it.
2. Exclude that list from your dynamic lists and searches.
3. To filter a list made by someone else, wrap it in a dynamic list of your own.

## 1. Make a "Not interested" list

In [My Lists](https://mdblist.com/mylists/), open the **Static** tab and click **New Static List**. Call it something like *Not interested* and make it private.

Add titles to it the same way you add to any static list: the static lists button on a title page, or the list button on any poster. The **Add to static lists** window also has **Create New Static List**, so you can make the list the first time you need it.

![The Add to static lists window on a title page, with "Not interested" selected](/assets/images/v2/hide_add_static.webp)

## 2. Exclude it from your lists

Open the search you build your list from ([Movies](https://mdblist.com/movies/) or [Shows](https://mdblist.com/shows/)), or open one of your dynamic lists and choose to edit it. Under **Lists, Streaming Services, Cast and more**, pick your list in **Popular lists to exclude**. Your own static lists are in that menu's **Your Static Lists** group, or type the list's name to find it.

![Typing "not" in Popular lists to exclude finds the Not interested static list](/assets/images/v2/hide_exclude_pick.webp)

Then click **Search** and save: **Create dynamic list** for a new list, or the **Edit List** section for an existing one. Every title on your *Not interested* list is now left out, and anything you add to it later drops out at the list's next refresh.

## 3. Filter someone else's list

Lists made by other members always show everything their owner put in them. To use one without the titles you don't want, wrap it in a dynamic list of your own:

1. Open the list and **Like** it. Liked lists appear in the search form's list menus.
2. Start a new search ([Movies](https://mdblist.com/movies/) or [Shows](https://mdblist.com/shows/), whichever the list holds) and open **Lists, Streaming Services, Cast and more**.
3. Pick the liked list in **Popular lists**, and your *Not interested* list in **Popular lists to exclude**.
4. Leave the other filters empty, unless you also want to narrow the list down (for example, only titles rated 7 or higher).
5. Click **Search**, then create the dynamic list from the **Create List** section.

![The search form with a liked list as the source and a "Not interested" list excluded](/assets/images/v2/hide_source_exclude.webp)

Your new list follows the original: titles its owner adds show up at your next refresh, unless they're on your *Not interested* list. Use your list instead of the original in [Radarr and Sonarr](/docs/third-party/radarr), [Stremio](/docs/third-party/stremio), [Plex](/docs/third-party/plex) or any other app.

The same works for curated and popular lists, such as the IMDb or JustWatch charts: pick them in **Popular lists** instead of a liked list.

## Good to know

- **Changes apply at the next refresh.** Adding a title to *Not interested* doesn't change your dynamic lists right away; it drops out the next time each list refreshes. How often that is depends on your [supporter tier](/docs/supporter).
- **One list, many uses.** Exclude the same *Not interested* list from as many dynamic lists as you like.
- **Only your lists change.** The original list and everyone else's view of it stay the same.
- **Just one list?** To drop a title from a single dynamic list only, use **Exclude items** on that list instead. See [Managing your lists](/docs/lists/managing#keeping-lists-up-to-date).
- **Radarr and Sonarr cleanup.** If Radarr or Sonarr is set to remove titles that leave your lists, excluding a title you already have can remove it from your library too.
