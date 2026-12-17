# Changelog

## [Unreleased]

## [0.0.19] - 2026-12-17

### Removed

- Remove the Founding License offer, its sold-out notices, seats meter, and countdown from the homepage, `/pricing`, and `/desktop`.
- Remove pre-order wording and Messenger pre-order routing now that One Click AI Desktop has launched. The 300,000 MMK Desktop License is bought directly at app.oneclickai.studio.

## [0.0.18] - 2026-12-05

### Fixed

- Show the brand teal instead of a pink tint in the `/desktop` hero glow and file drop zone, and in other soft brand tints across the site.

## [0.0.17] - 2026-12-05

### Added

- Add a `/desktop` page for One Click AI Desktop covering the recap workflow, local privacy, license terms, and system requirements.
- Add a pre-order countdown to the release date and a founding seats-left meter to the homepage offer.
- Show the Desktop App running, setup, and batch screens on `/desktop`, built to follow the light and dark theme and scale down to phones.

### Changed

- Sell the one-time Desktop License (Founding and Regular) across the homepage, `/pricing`, `/tools`, guides, and FAQ instead of VIP and VVIP web plans.
- Mark Movie Recap and Voice Cloning as available in the Desktop App and the other tools as coming soon.
- Lead the homepage product section with icon-led Desktop App benefits and show the 3 recap steps in an app window.
- Explain on the homepage, `/desktop`, and FAQ that the Desktop App never needs or touches ChatGPT, Gemini, or Google accounts.

### Removed

- Remove the VIP and VVIP plan comparison, the Smart Recap video comparison, and the `/credit` page, which now redirects to `/pricing`.

## [0.0.16] - 2026-11-11

### Changed

- Explain monthly credit releases and expiry without rollover on `/pricing` and `/credit`.

## [0.0.15] - 2026-10-31

### Changed

- Clarify the one-month and three-month pricing options on `/pricing`.

## [0.0.14] - 2026-10-30

### Changed

- Highlight Smart Recap in the homepage video comparison and improve mobile viewing.
- Add play buttons to the comparison videos and refine the Smart Recap feature copy.
- Highlight AI-assisted copyright-risk reduction in the Smart Recap comparison.

## [0.0.13] - 2026-10-29

### Changed

- Redesign the homepage hero with interactive Movie Recap previews, matching day and night visuals, and softly lit backgrounds for light and dark themes.
- Match the hero sample-video button to the site's secondary button style.

## [0.0.12] - 2026-10-29

### Changed

- Rework the homepage hero and show an original video alongside its Movie Recap result while retaining creator results.

## [0.0.11] - 2026-10-27

### Changed

- Show monthly and 3-month VIP and VVIP prices, credits, savings, and estimated video capacity on `/pricing`.
- Pass the selected plan and term in purchase links and clarify that customers choose them in the app.

## [0.0.10] - 2026-10-13

### Changed

- Document Movie Recap credit use as approximately 3 credits per source minute on `/credit`.

### Removed

- Remove Hook Maker, Football Content Maker, One Click Shorts, and Dhamma Content from the marketing catalog, pricing, credit rules, and guide; redirect old tool URLs to `/tools`.

## [0.0.9] - 2026-10-10

### Changed

- Announce 12 Nov 2026 sunset for Hook Maker, Football Content Maker, One Click Shorts, and Dhamma Content across tools, pricing, credit rules, guide, FAQs, and terms.

## [0.0.8] - 2026-09-21

### Changed

- Raise monthly credits to 90 on VIP and 240 on VVIP, and show approximate 2-min video capacity on `/pricing`.

## [0.0.7] - 2026-09-20

### Added

- Add a deeper dark-theme treatment to the compact homepage hero.

### Changed

- Use one neutral ToolCard design across the homepage, tools directory, and related-tool sections.
- Simplify the Guide directory to the two remaining workflow guides.
- Refine purchase and support action grouping across desktop and mobile layouts.

### Fixed

- Improve dark-theme contrast for pricing status text, Credit Rules links, guide labels, and resource icons.
- Restore mobile spacing for How to buy steps and stack its actions consistently.
- Remove the duplicate footer app-login link.

## [0.0.6] - 2026-09-19

### Added

- Add a compact homepage hero with a 9:16 Movie Recap sample that plays with audio after a click.
- Add a custom play overlay and a slow idle drift on the homepage sample video poster.
- Add a skip-to-content link and keyboard-accessible mobile navigation.
- Add homepage How to buy steps for opening the app, paying with KBZPay, and sending a screenshot.

### Changed

- Point the homepage primary CTA to `/pricing`.
- Keep both VIP and VVIP columns visible on small screens without horizontal scroll.
- Mark Knowledge Video as coming soon across tools, plans, and FAQs.
- Use VIP- and VVIP-specific labels on app purchase CTAs.
- Restore Messenger and Telegram support links in the header, footer, and mobile menu.
- Tighten homepage hero copy and remove the output-includes list.
- Replace the boxed mobile Menu control with an icon-only menu and grouped glass panel.
- Animate the mobile menu with a scrim fade, sliding panel, and menu-to-close icon morph.
- Replace the homepage credit examples with the How to buy flow.
- Remove the 5-minute credit calculator from `/pricing`.
- Fix the homepage How to buy step grid so desktop cells align evenly.
- Show KBZPay as the only payment method on the homepage.
- Present Movie Recap output as ready to post and clarify the AI copyright disclaimer.
- Refine the compact homepage hero with a soft ink gradient, vignette, and film grain.

### Fixed

- Round the `/pricing` comparison table corners without breaking sticky plan headers.
- Darken the primary action color so small button text meets contrast.
- Enlarge homepage proof screenshots so they stay readable beside the trust metrics.

## [0.0.5] - 2026-09-19

### Added

- Track marketing CTA and outbound clicks in Google Analytics (`cta_clicked`, `outbound_click`) and disclose Analytics on `/privacy`.

## [0.0.4] - 2026-09-16

### Changed

- Remove Movie Recap source-minute caps and daily generation limits from `/pricing`, `/credit`, and related plan copy.

## [0.0.3] - 2026-09-13

### Added

- Add a dedicated `/pricing` page that compares live VIP and VVIP monthly plans.

### Changed

- Point header and footer Pricing links to `/pricing`, and remove the homepage pricing cards.
- Show included and excluded plan features with check and X icons.
- Keep the pricing comparison as a table on small screens and let it scroll horizontally and vertically.
- Move Source Finder and Voice Cloning into Features; move Hook Maker, Football Content Maker, One Click Shorts, and Dhamma Content into Extra features.
- Improve VVIP column header contrast in dark mode.
- Send plan and buy CTAs to the One Click AI app (`https://app.oneclickai.studio`) instead of Messenger.

## [0.0.2] - 2026-09-12

### Added

- Load Google Analytics (`G-R75SP95XBT`) on every page with Next.js `@next/third-parties`.
