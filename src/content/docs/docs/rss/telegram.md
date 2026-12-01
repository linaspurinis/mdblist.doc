---
title: Telegram Integration via IFTTT
sidebar:
  label: New Item to Telegram
  order: 1
  badge:
    text: Supporter
    variant: caution
---

:::note[Supporter feature]
This feature is available to [supporters](/docs/supporter).
:::

Here is an example on how to get new Telegram Message on every Item added to your list
![](/assets/images/rss_telegram_if_then.png)


## Getting list RSS URL

From your list view [My Lists](https://mdblist.com/mylists/) click on RSS icon (Copy RSS URL).

## IFTTT integration

- For "If This" add RSS > New feed item
- Paste RSS URL from the previous step, click "Create Trigger"
- For "Then That" add "Telegram" > "Send message"
![](/assets/images/rss_telegram_message.png)
- Click “Create action” > "Continue" > "Finish".
