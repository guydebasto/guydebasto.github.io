# Design system: Guy de Basto, personal site

The source of truth for how the site looks. Every change is made against this file.

## 0. Dials
VARIANCE: 5 | MOTION: 1 | DENSITY: 4

## 1. Atmosphere
A writer’s page. White paper, navy ink (navy paper in dark mode), one column, plenty of room around the words. Quiet everywhere except the first screen, where the name is set large beside a colour photograph. It should read like a well-made publication, not a portfolio template.

## 1b. Signature element (exactly one)
**The green and blue tie stripe.** Taken from the regimental-style tie Guy wears in his photographs. It sits once under his name on each page, appears in the favicon and share image, and returns as the hover underline on the main titles and the navigation. It is never used as a section divider or background.

## 2. Palette and roles
- **Paper** (#ffffff; dark #0e1a33, his navy): page background
- **Navy ink** (#0e1a33; dark #eef1f6): text and headings
- **Slate** (#4f5a6b; dark #aab4c4): secondary text, dates, captions
- **Rule** (#e1e4ea; dark #26345a): hairlines between items
- **Link green** (#17603b; dark #7fd2a2): links, the one accent
- **Tie green** (#1f8a52) and **tie blue** (#2b47a8): the stripe only

## 3. Typography
- **Newsreader** for the name, headings and reading text, optical sizes on.
- **Archivo** (400 to 600) for interface text: navigation, dates, bylines, captions, labels, buttons.
- Name: Newsreader 600, sentence case, tight tracking, clamp(52px, 8.4vw, 92px).
- Section heads: Newsreader 500, clamp(30px, 4vw, 44px), balanced wrapping.
- Body: 19px (18px on phones), line height 1.6, measure about 65 characters.
- Small interface text: Archivo 15px minimum.
- No italics except inside quoted titles.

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

## 8. Researched AI tells to avoid (December 2026)
Sources: Krebs’s count of 500 Show HN sites (Gigazine, April 2026), Supercharge’s 60 signs of AI slop, Anthropic designers on Claude’s own habits (Behind the Craft), Impeccable, Hallmark, genjutsu and anti-slop-design-skills.
- Claude’s own habits: serif-only text, off-white or cream backgrounds, coloured bars on card edges.
- Gradients on backgrounds or headings, purple or indigo buttons, glow shadows, glass panels.
- Untouched component kits (shadcn), Inter, Space Grotesk, Instrument Serif, Geist, Syne, Fraunces.
- Centred hero with a pill badge, headline, subtitle and two buttons.
- Three or six identical icon cards, bento grids with thin content, numbered 01/02/03 steps.
- Stat banners and invented numbers (“10,000+ users”, “99.9% uptime”).
- All-caps or tracked labels, eyebrows above headings, decorative status dots, emoji in navigation.
- Large italic serif headlines, single italic words in a heading, very short two-word sentences.
- Em dashes, “it’s not X, it’s Y”, copy that would fit a competitor’s site unchanged.
- Cursor followers, scroll-triggered reveals, bouncing buttons, scroll-jacking.
