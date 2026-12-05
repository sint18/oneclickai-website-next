# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Myanmar creators who already make, or are about to start, Burmese movie-recap and short-form content. On the marketing site they decide whether the One Click AI Desktop app is worth a one-time license, check that their Mac or PC can run it, and then buy in the web app.

## Product Purpose

One Click AI Desktop runs Movie Recap on the creator's own Mac or Windows computer. A creator drops in a film or pastes a link, picks the voice, subtitles, and video settings against a live preview, and gets a recap video with Burmese or English narration and an SRT file. Batches of videos can run as separate recaps or one combined recap. The marketing site explains the app, the license, and the system requirements. Purchase, license keys, and installers live at app.oneclickai.studio. Success is a creator who understands the license and continues into the app to buy it.

## Positioning

A Burmese-first recap studio that runs locally and is bought once. It needs no credits, no monthly fee, and no upload of the film, and it never asks for or touches the creator's ChatGPT, Gemini, or Google accounts. Movie Recap and Voice Cloning are available in the Desktop App. The other tools are marked coming soon. VIP and VVIP web plans are no longer sold.

## Operating Context

Creators read the marketing site, then sign in at app.oneclickai.studio with Gmail and pay with KBZPay. Support approves the payment, and the license key and Mac/Windows installers appear in the account. Pre-orders receive them on the release date. Support is Messenger and Telegram. Licenses are not refunded, so the site points buyers to the system requirements before they pay.

## Capabilities and Constraints

Published commercial facts, with one source in `lib/site-content.ts`:

- Founding License: 250,000 MMK, pre-order, first 20 creators, until the release date.
- Regular License: 300,000 MMK, from the release date (12 Dec 2026).
- `activeLicenseTier` selects which offer the site shows. Switch it to `regular` on release day.
- `foundingSeatsTaken` drives the seats-left meter. Update it after each founding sale.
- One license covers up to 2 computers and every update of the purchased major version. The next major version is a discounted upgrade.
- No credits and no limit on the number of recaps.
- About 50 more voices are coming and will be included free. Treat this as coming, not shipped.
- System requirements live in `desktopSystemRequirements`. Windows needs a GPU with 8 GB of graphics memory; Windows on ARM is not supported.

The `/desktop` app screens are built from site tokens so they follow light and dark themes. They mirror the real Desktop App layouts but use fictional films (The Last Harbor, Night Train, Red Lantern). Never show real film titles. The site font renders a tilde like a minus, so estimates stay plain numbers. CTA and outbound clicks are tracked as `cta_clicked` and `outbound_click`.

## Brand Commitments

The product name is One Click AI, and the app is One Click AI Desktop. The company is AI Code Lab. Voice is Burmese-first. License names, tool names, and MMK figures stay in the form already published. Never name competitors.

## Evidence on Hand

Prices, seats, license terms, tool availability, and system requirements live in `lib/site-content.ts`. There are no customer testimonials, benchmarks, or press quotes to use. Do not invent any.

## Product Principles

- Sell one license, bought once, with the price and its deadline stated plainly.
- Show the founding offer's real limits: seats left and the release date.
- Make local processing and account safety concrete, not a slogan.
- Put system requirements before purchase, because licenses are not refunded.
- Keep one source for prices and license facts so copy cannot drift.
