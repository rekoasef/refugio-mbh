---
name: Refugio MBH
description: A hand-built wooden cabin among eucalyptus, 200 m from the Paraná, told as one day from arrival to fogón.
colors:
  bosque-950: "#0b140f"
  bosque-900: "#0f1a14"
  bosque-800: "#15241b"
  bosque-700: "#1f3327"
  bosque-600: "#2c4535"
  papel: "#efe6d4"
  papel-2: "#e4d8c0"
  crema: "#f3ecdf"
  tinta: "#17231b"
  tinta-2: "#4a5a4c"
  bronce: "#d5a464"
  bronce-claro: "#e8c48f"
  brasa: "#e58a3c"
  noche-900: "#0b111c"
  noche-800: "#111a29"
typography:
  display:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(2.6rem, 6.4vw, 5.6rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.012em"
  headline:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(2.6rem, 5vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.012em"
  title-lg:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(2.2rem, 3.6vw, 3.1rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "2.1rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.012em"
  title-sm:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "1.4rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "1.075rem"
    fontWeight: 400
    lineHeight: 1.7
  body-sm:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.375
    letterSpacing: "0.16em"
rounded:
  field: "12px"
  tile: "14px"
  frame: "20px"
  panel: "22px"
  pill: "9999px"
spacing:
  gutter-sm: "20px"
  gutter: "32px"
  grid: "20px"
  panel-pad-sm: "32px"
  panel-pad: "48px"
  section-sm: "96px"
  section: "128px"
  shell-max: "1320px"
components:
  button-brass:
    backgroundColor: "{colors.bronce}"
    textColor: "{colors.bosque-950}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 20px"
  button-brass-hover:
    backgroundColor: "{colors.bronce-claro}"
  button-ink:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.crema}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 20px"
  button-ink-hover:
    backgroundColor: "{colors.bosque-700}"
  button-outline:
    textColor: "{colors.crema}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 24px"
  button-outline-hover:
    textColor: "{colors.bronce-claro}"
  arrow-disc:
    backgroundColor: "{colors.bronce}"
    textColor: "{colors.bosque-950}"
    rounded: "{rounded.pill}"
    size: "36px"
  nav-reserve:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  nav-reserve-hover:
    backgroundColor: "{colors.bronce-claro}"
  input-glass:
    textColor: "{colors.crema}"
    rounded: "{rounded.field}"
    height: "48px"
    padding: "0 14px"
  input-paper:
    backgroundColor: "{colors.crema}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.field}"
    height: "48px"
    padding: "0 14px"
  panel-paper:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.panel}"
    padding: "48px"
  card-glass:
    textColor: "{colors.crema}"
    rounded: "{rounded.panel}"
    padding: "20px"
  photo-frame:
    backgroundColor: "{colors.bosque-800}"
    rounded: "{rounded.frame}"
  icon-tile:
    backgroundColor: "{colors.papel-2}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.tile}"
    size: "48px"
---

# Design System: Refugio MBH

## Overview

**Creative North Star: "Lamplight Among the Eucalyptus"**

The system is a forest at the edge of evening. The ground is a deep eucalyptus green, almost black, and everything else is light falling on it: cream paper panels that read like a guestbook laid on a table, brass for the warm light of a lamp and for every action, and, once the page reaches night, an ember orange. Real photographs and drone footage carry the page; the system's job is to frame them and get out of the way.

The ground is not fixed. It moves with the day: eucalyptus green for daylight, cooling through a gradient into blue-hour ink, where ember takes over from brass as the warm note. A single hand-drawn brass line, the walk to the river, threads the daylight sections and ends at the river. Density is low and pacing is generous: large serif headlines, long vertical gaps, photographs offset against text on a 12-column grid rather than stacked in even card rows.

Type is a warm, high-contrast serif (Gloock) against a clean geometric sans (Jost). The serif speaks; the sans informs and labels. There is one serif weight and no italic.

**Key Characteristics:**
- Dark eucalyptus ground (bosque) with cream text, never a light page.
- Cream paper panels with ink-green text for dense facts and the closing booking form.
- Brass (bronce) for actions, icons, the river line and the selection color; ember (brasa) only after dark.
- Generously rounded photo frames (20px) and panels (22px); pill-shaped actions with a round arrow disc.
- Thin cream hairlines (crema at 15–20%) as the only dividers.
- Motion is slow and settled: expo ease-out, scroll-drawn line, ambient muted video.

## Colors

A day-to-night palette: eucalyptus green ground, paper and ink, brass light, and a blue-hour ground lit by ember.

### Primary
- **Lamp Brass** (bronce): the action color. Filled booking button, the arrow disc inside every pill, line icons, the rating star, the "MBH" in the wordmark, the faint river route, focus rings, text selection and the input caret.
- **Warm Brass Light** (bronce-claro): brass lifted one step. Hover state for brass buttons and the nav pill, link hover text, the drawn (walked) part of the river line, hero fact icons, and error copy on the dark ground.

### Secondary
- **Ember** (brasa): the night accent. Appears only in the blue-hour and night sections: the "Noche" step of the day timeline, "se prende todo", "fogón." It never appears on the daylight ground.

### Neutral
- **Eucalyptus Night** (bosque-950): the darkest ground; text on brass buttons, the glass fields' tinted fill, the transparent end of scrims.
- **Eucalyptus Ground** (bosque-900): the page ground, the browser theme color, the solid nav bar, the glass booking card.
- **Eucalyptus Shade** (bosque-800): placeholder fill behind photographs while they load.
- **Eucalyptus Leaf** (bosque-700): hover for the ink button on paper.
- **Eucalyptus Moss** (bosque-600): scrollbar thumb.
- **Guestbook Paper** (papel): cream panels (the land, practicalities, closing booking strip) and the nav "Reservar" pill.
- **Folded Paper** (papel-2): icon tiles set inside paper panels.
- **Cream** (crema): all text on dark grounds, at full strength for headlines and stepped down by opacity for body (80%), facts (85–90%), meta (55–70%) and hairlines (15–20%). Also the field fill on paper.
- **Ink Green** (tinta): headlines and icons on paper; the ink booking button.
- **Faded Ink** (tinta-2): body copy and labels on paper.
- **Blue Hour** (noche-800) and **Night Ink** (noche-900): the evening ground. noche-800 only as the midpoint of the day-to-night gradient; noche-900 for the night, practicalities, host, close and footer sections.

### Named Rules
**The Light Falls on the Ground Rule.** The page is always dark. Light colors arrive as objects on it (paper panels, brass, photographs), never as the background of a whole section.

**The Brass Means Act Rule.** Brass is reserved for actions, icons, the river line and focus. It is never used for body copy or a decorative fill.

**The Ember After Dark Rule.** Ember (brasa) appears only on the blue-hour and night grounds, and only on a few words or one label. In daylight sections the warm note is brass.

## Typography

**Display Font:** Gloock (with Georgia, serif)
**Body Font:** Jost (with system-ui, sans-serif)

**Character:** A sturdy, high-contrast serif with the warmth of a carved sign, paired with a quiet geometric sans that handles every fact, label and form field.

### Hierarchy
- **Display** (400, clamp(2.6rem, 6.4vw, 5.6rem), 1.02): the hero H1 only, held to about 13ch. The closing "Prendé el fogón." pushes the same role to clamp(3rem, 7vw, 6rem) at 0.98.
- **Headline** (400, clamp(2.6rem, 5vw, 4.5rem), 1.02): section openers on the open ground (the house, the river, a day, night).
- **Title Large** (400, clamp(2.2rem, 3.6vw, 3.1rem), 1.06): headings inside paper panels and paired intro columns.
- **Title** (400, 2.1rem, 1.25): room names beside photographs. Day-timeline steps use 1.75rem at line-height 1; key/value figures use 1.45rem.
- **Title Small** (400, 1.4rem, 1.25): list item titles inside paper panels; the wordmark sits at 1.45–1.7rem.
- **Body** (400, 1.075rem, 1.7): running copy, capped at 62ch with pretty wrapping. Hero sub-line steps up to 1.2rem.
- **Body Small** (400–500, 0.95rem): fields, buttons, stat rows, footer.
- **Label** (500, 0.75rem, 0.16em tracking, uppercase): form field labels, nav links, hero facts, key/value terms. It names the thing beside it; it never sits above a heading as a section tag.

### Named Rules
**The Serif Speaks Rule.** Every heading, figure and wordmark is Gloock at weight 400, tracked -0.012em and balanced. No bold serif, no italic, no second display face.

**The Tabular Figures Rule.** Ratings, distances and travel times use tabular numerals.

## Layout

A centered shell, max 1320px, with 20px side gutters (32px from 640px). Sections breathe vertically: 96px of padding on small screens and 128–144px from 640px. Components sit on a 20px grid gap.

Content alternates rather than repeats. The house section places a photograph across 7 of 12 columns and text across 4, swapping sides each row, with one row staggering two portrait photographs. The day timeline is a five-column row on desktop with each card dropped by a different offset (0 to 96px), becoming a horizontal snap-scroll strip of 72vw cards on mobile. Paper panels pair with a full-height photograph in asymmetric splits (0.95fr / 1.05fr, 0.8fr / 1.2fr).

Full-bleed moments are reserved for moving image: the hero drone video (full viewport height) and the overhead drone section (78svh), each darkened by gradient scrims toward the ground color so text sits on the left and bottom.

Breakpoints follow Tailwind defaults (640, 768, 1024). The river line keeps to the left margin below 768px so it never crosses body text.

## Elevation & Depth

Mostly flat. Depth comes from tonal layering (paper on forest, glass on video) and from photographic scrims, not from shadows. Two soft, ambient shadows exist, both on elements that float over moving image or scrolled content.

### Shadow Vocabulary
- **Glass lift** (`box-shadow: 0 24px 60px -24px rgb(0 0 0 / 0.7)`): the glass booking card over the hero video, with a 12px backdrop blur and a 15% cream hairline.
- **Nav settle** (`box-shadow: 0 8px 24px -12px rgb(0 0 0 / 0.6)`): the nav bar once the page scrolls past 40px, with 85% ground fill and backdrop blur.

### Named Rules
**The Scrim, Not the Box Rule.** Text over photography or video is made legible by gradient scrims fading to the ground color (bosque-900 or noche-900), never by putting the text in a box. The one glass surface is the booking card.

## Shapes

Soft, generous corners on anything that holds an image or a panel; full pills for every action. Photo frames are 20px, panels and the glass card 22px, inset tiles and thumbnails 14px, form fields 12px. Lines are thin and cream: 1px hairlines at 15–20% opacity divide columns, list rows and the footer. The one free-form shape is the river line: a 1.5–2px brass stroke with round caps and a deliberate ink wobble, measured from the page layout.

## Components

### Buttons
Pill-shaped, with the label on the left and a 36px round arrow disc tucked into the right end.
- **Shape:** full pill (9999px), padding 8px right, 20–24px left, so the disc sits nearly flush.
- **Brass (on dark):** bronce fill, bosque-950 text, disc in bosque-950 with a brass arrow. Hover lifts to bronce-claro.
- **Ink (on paper):** tinta fill, crema text, disc in bronce with an ink arrow. Hover moves to bosque-700.
- **Outline (on video):** transparent, 1px cream border at 50%, crema text, brass disc. Hover turns the border brass and the text bronce-claro.
- **Motion:** colors change in 200ms; the arrow disc nudges 2px toward its direction (right, or down for in-page jumps) over 300ms on expo ease-out; press scales to 0.98.
- **Focus:** 2px brass outline, 3px offset.

### Inputs / Fields
- **Style:** 48px tall, 12px radius, 1px border, 0.95rem text, uppercase Label above each.
- **Glass (on dark):** bosque-950 at 40% fill, cream border at 20%, cream text; hover border 40%, focus border brass.
- **Paper:** crema fill, tinta border at 20%, tinta text; hover 40%, focus 70%.
- **Date picker:** the native calendar icon is tinted brass on dark and left untinted on paper. The caret is brass.
- **Error:** a polite live line below the form, bronce-claro on dark.

### Cards / Containers
- **Paper panel:** papel fill, tinta text, 22px radius, 32px padding (48px from 640px), no border, no shadow. Holds dense lists divided by tinta hairlines at 15%.
- **Glass card:** bosque-900 at 75% over video, cream hairline at 15%, 22px radius, backdrop blur, Glass lift shadow. Only for the hero booking card and the overhead-section distance table (bosque-950 at 55%, no shadow).
- **Icon tile:** 48px papel-2 square at 14px radius holding a tinta line icon, inside paper panels.

### Navigation
Fixed, transparent over the hero, turning to 85% bosque-900 with blur and Nav settle after 40px of scroll (500ms, expo ease-out). Wordmark left ("Refugio" in cream, "MBH" in brass), three Label links centered (cream at 85%, brass-light on hover, hidden below 768px), and a papel "Reservar" pill right that turns bronce-claro on hover. Height 64px, 80px from 640px.

### Photo Frame
Every photograph sits in a 20px-rounded frame with a bosque-800 fill behind it, cropped to fill. Aspect ratios are chosen per role: 4:3 for rooms, 4:5 and 3:4 for portraits and the day timeline. Frames never carry borders or shadows.

### River Line (signature)
A hand-drawn brass line that threads the house and land sections and ends just above the river heading. It runs down the gutter between photo and text, swings loosely between sections, and wobbles slightly every ~110px like ink. The full route shows faintly (bronce, 38% opacity, 1.5px); the walked portion draws over it in bronce-claro at 2px as the visitor scrolls, on a soft spring. With reduced motion the line is drawn complete. It sits above content but ignores pointer events.

### Line Icons
Lucide outline icons at 1.25–1.4 stroke: brass or brass-light on dark, tinta on paper. They label facts; they never decorate headings.

## Do's and Don'ts

### Do:
- **Do** keep the page ground dark (bosque-900 by day, noche-900 by night) and bring light in as paper panels, brass and photographs.
- **Do** cool the ground from bosque-900 to noche-900 through a gradient when the story moves into evening, and switch the warm accent from brass to ember there.
- **Do** frame every photograph at 20px radius and every panel at 22px; make every action a pill with the 36px arrow disc.
- **Do** set headings in Gloock 400 at -0.012em and body in Jost at 1.7 line-height, capped near 62ch.
- **Do** make text over video legible with gradient scrims to the ground color.
- **Do** use 1px cream hairlines at 15–20% for every divider on dark, tinta at 15% on paper.
- **Do** respect reduced motion: poster frames instead of video, the river line drawn complete, no smooth scroll.

### Don't:
- **Don't** put a light background behind a whole section; paper is a panel on the ground, not the ground.
- **Don't** use ember (brasa) in daylight sections, or brass for running text.
- **Don't** add hard or offset shadows; the two soft shadows above are the whole vocabulary.
- **Don't** use bold or italic Gloock, or a second display face.
- **Don't** place uppercase Labels above headings as section tags; Labels name fields, links and facts.
- **Don't** add borders or shadows to photo frames.
