# ReplyRush

Never run out of things to say. Paste any message and get natural reply ideas in seconds — pick a tone (Natural, Funny, Confident, Mature, Savage, Friendly) and tap any reply to copy it, or share it straight from your phone's share sheet.

Free, no sign-up, fast static site (no backend).

Live: https://replyrush-seven.vercel.app

## What's in here

- `index.html` — the generator (dark design, tap-to-copy, share buttons).
- `data.js` — the reply database: 106 situations across 15 categories
  (night & morning, I miss you, left on read, how are you, first date,
  funny comebacks, apology, birthday, flirty/relationship, school/friends,
  what are you doing, compliments, goodbye, thanks, small talk),
  each with replies in all 6 tones (1,344 reply strings total).
- `replies/<slug>/` — 12 SEO pages for the top searched queries
  (e.g. what to reply when someone says "I miss you"), each with
  example replies, a share button, FAQ schema, and a link back to the tool.
  Regenerate with `node tools/generate-seo.mjs` (reads `data.js`).
- `sitemap.xml`, `robots.txt` — cover the homepage + all 12 SEO pages.
- `vendor/analytics/index.mjs` — vendored `@vercel/analytics` browser
  build (v2.0.1). Pages call `inject()` and log a `reply_generated`
  custom event (situation + tone) on every generation.
- `tools/generate-seo.mjs` — SEO page generator (not deployed).

## Analytics — one dashboard step left

Web Analytics is wired up but the project toggle is still off:
`features.webAnalytics` is `false` for the project, and there is no
public API/CLI way to flip it (verified against the Vercel OpenAPI spec).
Enable it in the dashboard: Vercel → replyrush → Analytics → Enable.
No redeploy is needed afterwards — `inject()` loads
`/_vercel/insights/script.js` dynamically, and queued `track()` events
start flowing once the script returns 200.

Built by Jozzy.
