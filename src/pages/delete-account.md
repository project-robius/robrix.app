---
title: "Delete Your Account"
description: "How to delete the Matrix account that you use in Robrix, and what happens to its data."
layout: "~/layouts/Prose.astro"
---

*Last updated: December 21, 2026*

Robrix is a [Matrix](https://matrix.org) chat client developed by [Project Robius](https://github.com/project-robius) and published under the [GOSIM Foundation](https://gosim.org). There are no separate accounts for Robrix: you log in with a Matrix account, which lives on the homeserver that you chose when you created it (like `matrix.org`). This page explains how to delete that account and its data.

## From Robrix

1. Open Robrix's settings by choosing your own avatar.
2. Under **Account**, choose **Delete Account**.
3. Follow the steps that Robrix shows you. They depend on your homeserver:
   - Some homeservers let Robrix delete your account right away, once you've confirmed it with your password or in your browser.
   - Others, like `matrix.org`, only let you delete it on their website, which Robrix opens for you.

## Without Robrix

You don't need Robrix to delete your account. Log in to your homeserver's website, and look for an option to delete or deactivate your account. For `matrix.org`, that's [account.matrix.org](https://account.matrix.org/account/).

If you can't log in, please contact the administrators of your homeserver. We can't delete your account ourselves, because we don't run your homeserver and don't have access to it.

## What gets deleted

- **On your homeserver:** your login details, sessions, encryption keys, and settings, along with any email addresses and phone numbers that you added. You also leave all of your rooms, and nobody can use your user ID again, not even you.
- **On your device:** everything that Robrix stored for that account, including its cached messages and media, encryption keys, and settings. If you deleted your account on a website instead of in Robrix, or used Robrix on other devices, this data stays there until you uninstall Robrix (on a computer, you may also have to delete its app data folder).

## What may be kept

- **Messages that you sent** stay visible to the people who already received them, much like an email does. By default, Robrix also asks your homeserver to hide them from people who join those rooms later. If you want to remove certain messages for everyone, delete them before you delete your account.
- **Your homeserver** may keep some data for longer, such as logs and backups. Its privacy policy says what it keeps and for how long.
- **Other homeservers and bridged services** that received your messages keep their own copies, under their own policies.
- **Files that you downloaded** stay in your Downloads folder until you delete them.

We don't keep any of your data ourselves. Our push gateway forwards your notifications without storing them, and any logs about failures are deleted after 7 days at most. Our [Privacy Policy](/privacy) has the details.

## Deleting data without deleting your account

- To delete a message, long-press or right-click it in Robrix, and then choose **Delete**.
- To delete what Robrix stores on your device, log out and then uninstall it.
- To stop your notifications from going through our push gateway, turn off notifications in Robrix's settings, or log out.

## Contact

If you need help with any of this, you can either open an issue at [github.com/project-robius/robrix](https://github.com/project-robius/robrix/issues), or for more private queries, email us at: `it [at] gosim.org`.
