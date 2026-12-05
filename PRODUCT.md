# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Myanmar creators who already make, or are about to start, Burmese movie-recap and short-form content. On the marketing site they compare VIP and VVIP before they pay in the app. They choose the plan first. Monthly or 3 months is the second choice.

## Product Purpose

One Click AI is a Burmese-first suite of AI-assisted content tools. The lead workflow is Movie Recap: a creator uploads a source video and gets a recap with Burmese narration, timed subtitles, and an SRT download. The marketing site explains the tools and the plans. Purchase and generation happen in the app. Success is a creator who understands the plan difference and continues into the app to pay.

## Positioning

One suite for Myanmar creators, led by a Burmese movie-recap workflow, sold as two credit plans rather than as a generic video editor. VIP is for someone starting a regular posting habit. VVIP is for someone running Movie Recap seriously, needing more output, priority processing, and the VVIP-only tools.

## Operating Context

Creators read the marketing site, then buy at app.oneclickai.studio with KBZPay. Support is Messenger and Telegram. Each plan has a monthly price and a 3-month price. The offer the business wants them to take is VVIP for 3 months. Offer labels are Burmese. The same numbers stay in MMK.

## Capabilities and Constraints

Published commercial facts, with one source in `lib/site-content.ts`:

- VIP monthly: 35,000 MMK, 90 credits, about 15 two-minute videos, normal processing.
- VIP for 3 months: 99,000 MMK, 270 credits, save 6,000 MMK.
- VVIP monthly: 59,000 MMK, 240 credits, about 40 two-minute videos, priority processing.
- VVIP for 3 months: 165,000 MMK, 720 credits, save 12,000 MMK.
- Three-month credits are monthly credits times 3. Three-month prices are below three times the monthly price by the stated savings.

Do not show ATS Pro source minutes. Do not restore the removed “2× credits” claim. The feature comparison (processing, included tools, upcoming Knowledge Video) stays available. Credit rates are explained on `/credit`, not invented on the pricing page. The site font renders a tilde like a minus, so estimates stay plain numbers. Light and dark themes both ship. Plan buttons are tracked as `pricing_vip` and `pricing_vvip`.

## Brand Commitments

The product name is One Click AI. The company is AI Code Lab. Voice is Burmese-first. Plan names, tool names, credits, and MMK stay in the form already published. Offer labels on the pricing page are Burmese, with the same numbers.

## Evidence on Hand

Prices, credits, savings, tool access, and comparison rows live in `lib/site-content.ts`. There are no customer testimonials, benchmarks, or press quotes to use. Do not invent any.

## Product Principles

- Choose the plan before the term.
- Recommend VVIP for 3 months without hiding the other three offers.
- Say commercial facts in Burmese labels and exact MMK figures.
- Keep one source for prices and credits so a term cannot drift from its monthly plan.
- Do not add a capacity claim the product owner has rejected.
