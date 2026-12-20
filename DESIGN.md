# Design system: Guy de Basto, personal site

The source of truth for how the site looks. Every change is made against this file.

## 0. Dials
VARIANCE: 5 | MOTION: 1 | DENSITY: 4

## 1. Atmosphere
A writer’s page. Warm paper, navy ink, one column, plenty of room around the words. Quiet everywhere except the first screen, where the name is set large beside a colour photograph. It should read like a well-made publication, not a portfolio template.

## 1b. Signature element (exactly one)
**The green and blue tie stripe.** Taken from the regimental-style tie Guy wears in his photographs. It sits once under his name on each page, appears in the favicon and share image, and returns as the hover underline on the main titles and the navigation. It is never used as a section divider or background.

## 2. Palette and roles
- **Paper** (#f5f1e8; dark #14161c): page background
- **Navy ink** (#0e1a33; dark #ece7dc): text and headings
- **Slate** (#545a66; dark #a8a397): secondary text, dates, captions
- **Rule** (#d9d2c3; dark #2d313a): hairlines between items
- **Link green** (#17603b; dark #7fd2a2): links, the one accent
- **Tie green** (#1f8a52) and **tie blue** (#2b47a8): the stripe only

## 3. Typography
- One family: **Newsreader** (Google Fonts), optical sizes on.
- Name: Newsreader 600, sentence case, tight tracking, clamp(52px, 8.4vw, 92px).
- Section heads: Newsreader 500, clamp(30px, 4vw, 44px), balanced wrapping.
- Body: 19px (18px on phones), line height 1.6, measure about 65 characters.
- Small text: 16px minimum.

## 4. Components
- Lists separated by hairlines, never cards.
- Links underlined; titles and nav take the tie stripe on hover.
- Buttons are text buttons with a 44px tap target.
- No pills, badges, icons or shadows.

## 5. Layout
- One centred column, 680px wide. The hero splits photo and text from 900px up.
- Name, sentence and links visible at 1280 by 800 without scrolling.
- No horizontal scroll at 320px.

## 6. Motion
None by default. Any motion uses transform and opacity only, runs once, and is switched off under reduced motion.

## 7. Banned
Eyebrow labels and tracked capitals, middle-dot meta strings, cards, gradients, glows, custom cursors and cursor followers, scroll-triggered reveals, emoji, invented numbers or quotes, em dashes, stock photographs, more than one accent.
