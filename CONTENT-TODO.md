# Content to supply before launch

Everything below is a placeholder or needs a decision from MH Insurance. Nothing here was invented to look real: sample items are labelled as samples on the page.

## Must be done before the site goes live

| Item | What visitors see now | What is needed | Where to change it |
|---|---|---|---|
| Testimonials | Three cards labelled "Sample testimonial" | Real quotes, with each client's written permission | `frontend/src/content/_placeholders.js`, `PLACEHOLDER_TESTIMONIALS` |
| Carrier logos | Six empty "Carrier logo" boxes | Logo files, with each carrier's permission to show them | `PLACEHOLDER_CARRIERS` in the same file, and `components/sections/TrustStrip.jsx` to show image files |
| Privacy policy, terms, accessibility | Draft text with a "pending review" note | A lawyer's review of the text | `frontend/src/content/legal.js`, then set `LEGAL_REVIEW_PENDING` to `false` |
| Licence wording | The footer calls MH Insurance a "licensed insurance brokerage" and the home page says "Licensed in Ontario" | Confirmation that this matches the licences held | `ui.js` and `home.js` in `frontend/src/content/` |

After replacing the testimonials and logos, set `TODO_REPLACE` to `false` in `_placeholders.js`. This removes the "Sample testimonial" labels, so do it last.

## Should be replaced when available

| Item | Now | What is needed | Where to change it |
|---|---|---|---|
| Team section | Hidden | Names, roles, short biographies and photos of people who agree to appear | `PLACEHOLDER_TEAM`, then set `SHOW_TEAM` to `true` |
| Photos | 22 stock photos from Pexels, five of them full-screen on the home page | Photos of the office, advisors and clients who have agreed | `frontend/src/assets/hero/` with `content/heroImages.js`, and `frontend/src/assets/photos/` with `content/images.js` |
| Logo | The name set in type under a shield icon | A logo as an SVG file | `frontend/src/components/layout/` and `frontend/public/favicon.svg` |
| Link preview image | A generated card | A branded image, 1200 by 630 pixels | `frontend/public/social-card.jpg` |
| Starter articles | Six general guides | A licensed advisor's check of the text | Admin panel, Articles |

## Good to confirm

- Phone numbers, address, hours and email in `frontend/src/config/company.js`. The API keeps its own copy for emails in `backend/src/config/company.js`.
- The list of services in `frontend/src/content/services.js`.
