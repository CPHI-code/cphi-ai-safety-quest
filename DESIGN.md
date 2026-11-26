---
name: AI Safety Quest
description: A painted market signboard course that teaches CPHI Nigeria staff five rules for safe AI use.
colors:
  blue: "#007CFF"
  blue-deep: "#0062D1"
  navy: "#0B1E3A"
  orange: "#FF7A00"
  green: "#80DF00"
  sky: "#8FC2FF"
  amber: "#FFB400"
  red: "#D93025"
  paper: "#FFFFFF"
  wash: "#EAF2FC"
  line: "#C4D3E8"
  body: "#2C3A55"
  board-text: "#DCE7F7"
  muted-ink: "#47567A"
  faint-ink: "#5A6B88"
  dash: "#7F93B3"
  disabled-rim: "#8A9AB6"
  disabled-fill: "#D5DEEC"
  ok-ink: "#245F00"
  ok-rim: "#2F7F00"
  ok-wash: "#E6F8CB"
  no-ink: "#A52019"
  no-wash: "#FDE5E2"
  amber-ink: "#6B4700"
  amber-wash: "#FFF1CC"
typography:
  display:
    fontFamily: "Lilita One, Arial Rounded MT Bold, system-ui, sans-serif"
    fontSize: "clamp(2.7rem, 12.5vw, 4.2rem)"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Lilita One, Arial Rounded MT Bold, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 8.6vw, 3.1rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  title:
    fontFamily: "Lilita One, Arial Rounded MT Bold, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 6vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.08
  subtitle:
    fontFamily: "Lilita One, Arial Rounded MT Bold, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.15
  button:
    fontFamily: "Lilita One, Arial Rounded MT Bold, system-ui, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0.01em"
  question:
    fontFamily: "Atkinson Hyperlegible, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.3rem, 5.2vw, 1.6rem)"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Atkinson Hyperlegible, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.3
  small:
    fontFamily: "Atkinson Hyperlegible, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.35
rounded:
  r-s: "12px"
  r-m: "18px"
  r-l: "26px"
  pill: "99px"
spacing:
  gutter: "16px"
  press-gap: "14px"
  panel-pad: "22px"
  panel-gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy}"
    typography: "{typography.button}"
    rounded: "{rounded.r-m}"
    padding: "12px 26px"
    height: "60px"
    width: "100%"
  button-go:
    backgroundColor: "{colors.green}"
    textColor: "{colors.navy}"
    typography: "{typography.button}"
    rounded: "{rounded.r-m}"
    padding: "12px 26px"
    height: "60px"
  button-blue:
    backgroundColor: "{colors.blue-deep}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.r-m}"
    padding: "12px 26px"
    height: "60px"
  button-plain:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    typography: "{typography.button}"
    rounded: "{rounded.r-m}"
    padding: "12px 26px"
    height: "60px"
  button-disabled:
    backgroundColor: "{colors.disabled-fill}"
    textColor: "{colors.faint-ink}"
    rounded: "{rounded.r-m}"
  option:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.r-m}"
    padding: "12px 18px"
    height: "66px"
  option-picked:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
  option-right:
    backgroundColor: "{colors.ok-wash}"
    textColor: "{colors.ok-ink}"
  option-wrong:
    backgroundColor: "{colors.no-wash}"
    textColor: "{colors.no-ink}"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 18px"
    height: "52px"
  chip-selected:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.r-s}"
    padding: "12px 16px"
    height: "58px"
  board:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.board-text}"
    rounded: "{rounded.r-l}"
    padding: "28px 24px 30px"
  panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.body}"
    rounded: "{rounded.r-l}"
    padding: "24px 22px 26px"
  level-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.body}"
    rounded: "{rounded.r-m}"
    padding: "14px 16px"
  level-row-next:
    backgroundColor: "{colors.wash}"
  count-pill:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "9px 13px"
  feedback-sheet-ok:
    backgroundColor: "{colors.ok-wash}"
    textColor: "{colors.ok-ink}"
    rounded: "{rounded.r-l}"
  feedback-sheet-no:
    backgroundColor: "{colors.no-wash}"
    textColor: "{colors.no-ink}"
    rounded: "{rounded.r-l}"
---

# Design System: AI Safety Quest

## Overview

**Creative North Star: "The Market Signboard"**

Every screen is a hand-painted sign: flat fields of saturated colour, fat sign-painter lettering, and thick navy outlines, like the slogan on the back of a lorry. The ground is one continuous coat of CPHI blue. On it sit two kinds of board: navy boards that announce (white painted lettering, key words in orange) and white boards that are read and worked on. Rules are not bullet points here; each one is a motto that gets painted onto a plate in its own colour and collected.

Everything pressable is built like an enamel push-button: a thick navy rim, a solid lower edge, and a 5px drop when pressed. The scale is large and the count is low. One idea per screen, one column 640px wide on every device, tap targets from 48px up, and no type smaller than 0.95rem. The audience includes people with low digital confidence on phones, so nothing depends on hover, on colour alone, or on reading small print.

The system refuses two neighbours named in its direction: the bouncy mascot lesson-path and the grey compliance slideshow. It is warm without a character and serious without being drab.

**Key Characteristics:**
- Flat painted colour fields; no gradients, textures or photography anywhere in the interface.
- Navy outlines of 3px to 6px on every board edge, control and plate.
- A solid lower edge on pressable things, which shortens on press.
- Sign-painter display face for mottos, headings, numerals and button labels; a high-legibility sans for everything that is read.
- Five level colours that own whole plates rather than tinting small details.
- Colour always travels with a word and a shape (circle, rounded square, octagon; tick, cross).
- One fixed frame and scale for every level: same top row, same card, same sheet.

## Colors

A signwriter's tin of five enamels over a blue ground, held together by navy and white.

### Primary
- **CPHI Blue** (#007CFF): the ground. It covers the whole page behind every board and is the certificate's field. It is a surface, not a text colour.
- **Board Navy** (#0B1E3A): announcement boards, every outline and rim, heading ink on white, the solid lower edge of buttons, selected chips and picked answers.
- **Signal Orange** (#FF7A00): the primary button, the key words inside a navy board, the "next" marker, list bullets, the text caret and selection.

### Secondary
- **Leaf Green** (#80DF00): the go and continue button, completed meter segments, the stroke under a board headline, ticked pledge boxes.
- **Deep Blue** (#0062D1): text links on white, the blue button, and the level 2 plate. It is the only blue that carries white text at body size.

### Tertiary
- **Sky** (#8FC2FF): the level 5 plate.
- **Amber** (#FFB400): star fill, the quiz plate, the toast rim, a missed meter segment, the "ask first" lamp.
- **Stop Red** (#D93025): the "never" lamp and the wrong-answer rim. Never a button colour.

The five level plates, in order: orange, deep blue, leaf green, navy, sky. The final quiz takes amber. Orange, green, sky and amber plates carry navy lettering; deep blue and navy plates carry white.

### Neutral
- **Paper** (#FFFFFF): reading boards, the top bar, inputs, unselected controls, the border around navy boards.
- **Wash** (#EAF2FC): quiet fills inside a white board: notes, the tag pill, the "next" level row, bar tracks.
- **Line** (#C4D3E8): hairline under maskable words, inactive pager dots, locked level discs.
- **Body Ink** (#2C3A55): running text on white.
- **Board Text** (#DCE7F7): running text on a navy board.
- **Muted Ink** (#47567A): hints, small print, locked labels.
- **Faint Ink** (#5A6B88): placeholders, blank plate numerals, the muted sound control.
- **Dash** (#7F93B3): the dashed outline of an unpainted plate.
- **Disabled** (fill #D5DEEC, rim #8A9AB6): unavailable buttons and locked level rows.

### Feedback pairs
Each state is a pale wash with a dark ink of the same hue, never a saturated fill behind text.
- **Right**: wash #E6F8CB, ink #245F00, rim #2F7F00.
- **Wrong**: wash #FDE5E2, ink #A52019, rim Stop Red.
- **Caution or waiting**: wash #FFF1CC, ink #6B4700.

Sixteen of these are custom properties in the stylesheet. Board Text, Muted Ink, Faint Ink, Dash, the disabled pair, the right rim and the caution pair are repeated literals in the source and should be referenced by these names when new surfaces are built.

### Named Rules
**The Whole Plate Rule.** A level colour owns an entire plate, header or disc, edge to edge. It is never reduced to a stripe, a dot or a tint on a white card.

**The Word And Shape Rule.** No colour carries meaning alone. Green is a circle with "go ahead", amber is a rounded square with "ask first", red is an octagon with "never"; right and wrong carry a tick or a cross and a spoken word.

**The Ground Is Not Ink Rule.** CPHI Blue is never used as text on white (3.9:1). Links and blue lettering use Deep Blue.

**The White On Blue Rule.** Text set directly on the blue ground is white, bold, and at least 1.2rem, or in the display face. White on the ground measures 3.9:1, which only large text can carry.

## Typography

**Display Font:** Lilita One (with Arial Rounded MT Bold, system-ui, sans-serif)
**Body Font:** Atkinson Hyperlegible, 400 and 700 (with system-ui, -apple-system, Segoe UI, sans-serif)

Both are self-hosted as woff2 (latin and latin-ext) and declared with `font-display: swap`. Only the Lilita One latin file is preloaded.

**Character:** A fat, round, single-weight brush face does the shouting, and a typeface drawn for low-vision readers does the explaining. The contrast is between a painted sign and a clear voice, not between two sizes of the same thing.

### Hierarchy
- **Score** (Lilita One 400, clamp(4.2rem, 20vw, 6rem), 0.9): the quiz result numeral on the blue ground. One per screen at most.
- **Display** (Lilita One 400, clamp(2.7rem, 12.5vw, 4.2rem), 1): the motto on a won signboard.
- **Headline** (Lilita One 400, clamp(2.1rem, 8.6vw, 3.1rem), 1, 0.005em): the screen's one h1.
- **Title** (Lilita One 400, clamp(1.6rem, 6vw, 2rem), 1.08): board and sheet headings.
- **Subtitle** (Lilita One 400, 1.25rem, 1.15): headings inside a card, level names, plate numerals.
- **Button** (Lilita One 400, 1.4rem, 1.1, 0.01em; 1.75rem for the big variant).
- **Question** (Atkinson Hyperlegible 700, clamp(1.3rem, 5.2vw, 1.6rem), 1.3): the question a learner must answer. It is a heading set in the reading face on purpose.
- **Body** (Atkinson Hyperlegible 400, 1.125rem, 1.5): all running text. The lead paragraph steps to 1.2rem. Line length is held by the 640px column.
- **Label** (Atkinson Hyperlegible 700, 1.05rem to 1.15rem, 1.3): field labels, chips, answer options.
- **Small** (Atkinson Hyperlegible 400, 1rem; pills at 700 0.95rem): hints, scale ends, status pills. Nothing is smaller than 0.95rem.

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`. Bold inside running text turns navy.

### Named Rules
**The Paint Or Read Rule.** If it is a sign (a motto, a heading, a numeral in a disc, a button label) it is Lilita One. If the learner has to read and weigh it (a question, an answer, an explanation, a form label) it is Atkinson Hyperlegible. A question is never set in the display face.

**The Sentence Case Rule.** Lettering is written in sentence case at natural spacing. The stylesheet contains no uppercase transform and no tracking beyond 0.01em.

**The Drop Shade Rule.** A hard offset letter shade (2px 2px at plate size, 3px 3px on the signboard, no blur) belongs to motto lettering on a coloured plate and nowhere else. Its colour is the plate's paired shade: pale peach on orange, pale green on green, white on sky, navy on deep blue, blue on navy.

## Layout

One centred column, 640px at most, with 16px side gutters and safe-area insets respected. There is no multi-column page layout at any width; a laptop shows the same column as a phone with more blue around it.

The shell, top to bottom: a 10px painted band in three equal parts (leaf green, orange, navy) that scrolls away; a sticky white bar holding the logo (40px tall, 46px from 720px, 34px under 380px), the motto count pill and the 48px sound control; then the column, with 22px top padding (36px from 720px).

Boards stack with 22px to 24px between them. Inside a white board the padding is 24px 22px 26px (30px 32px 32px from 720px); a navy board takes 28px 24px 30px (38px 36px 40px from 720px). Pressable rows stack at 14px, which leaves room for the 7px lower edge. Chips wrap at 10px. Fields are 20px apart.

The task frame is fixed for every level and for the quiz: a top row with a round close control and a segmented progress meter (14px tall segments, 5px apart), one white card, and a feedback sheet that rises from the bottom edge. While the sheet is up the column gains 260px of bottom padding so the card can scroll clear of it.

Breakpoints are two. From 720px, padding opens up and the say-this/not-that pair sits side by side. Under 380px, level rows drop their state label to a second line and two-up answers stack.

Print shows the certificate only: A4 landscape, zero margin, shell hidden.

## Elevation & Depth

Depth is physical and of two kinds, and both are solid first. Pressable things have a solid lower edge. Boards have a translucent solid ledge and, beneath it, one soft cast shadow onto the blue. Nothing floats on a blur alone, and there is no tonal-elevation scale.

### Shadow Vocabulary
- **Enamel edge** (`box-shadow: 0 7px 0 <rim colour>`): buttons, answer options, level rows. On press it becomes `0 2px 0` while the control moves down 5px.
- **Board ledge** (`box-shadow: 0 10px 0 rgba(11, 30, 58, .32), 0 26px 40px -18px rgba(11, 30, 58, .5)`): white boards and question cards. Navy boards use .6 and the signboard and certificate .65 with a 30px 46px cast.
- **Painted inner line** (`box-shadow: inset 0 0 0 4px <plate>, inset 0 0 0 6px <lettering colour>`): the signwriter's inset border on a motto plate; 8px and 11px on the large signboard.
- **Bar** (`box-shadow: 0 6px 18px -8px rgba(11, 30, 58, .45)`): the sticky top bar only.
- **Sheet lip** (`box-shadow: 0 -5px 0 #0B1E3A, 0 -18px 40px -12px rgba(11, 30, 58, .5)`): the top edge of the feedback sheet.
- **Toast** (`box-shadow: 0 12px 26px -8px rgba(11, 30, 58, .6)`).

### Named Rules
**The Edge Means Press Rule.** A solid opaque lower edge is the sign that something can be pressed. Boards and cards get the translucent ledge instead, so nothing that only displays looks like a button. The edge is always directly below (no sideways offset).

## Shapes

Rounded, thick and outlined. Three radii do almost all the work: 12px for inputs, notes and small boxes; 18px for buttons, options and rows; 26px for boards, cards, the sheet's top corners and the signboard. Pills (99px) are for chips and status. Full circles are for numerals in discs, the sound and close controls, and lamps. Motto plates and the certificate frame use 14px in the build, an untokenised value between the first two steps.

Outlines are navy and heavy: 3px on inputs, chips and inner cards; 4px on buttons, options, rows and discs; 5px to 6px white on navy boards and the signboard. A dashed 3px outline in Dash always means "not painted yet": a blank plate or an unearned motto.

Icons are drawn, not typed: inline SVG on a 24px grid, 2.5px round-capped strokes in the current text colour, 3.2px for the tick and cross. Lamps are pure geometry: a circle, a rounded square, an octagon cut with a clip-path.

## Components

### Buttons
Chunky enamel: the most tactile thing on the screen.
- **Shape:** 18px radius, 4px navy rim, 7px solid navy lower edge, at least 60px tall, full width by default (a fit-to-content variant exists for secondary actions in a row).
- **Primary:** orange with navy lettering, padding 12px 26px, a 26px trailing icon where the action moves forward.
- **Variants:** go (leaf green, for continue and next), blue (deep blue with white lettering), plain (white, the secondary action), big (72px tall, 1.75rem label, for a screen's single starting action).
- **Hover / Press:** hover brightens by 5%. Press drops the button 5px and shortens the edge to 2px in 90ms ease-out.
- **Disabled:** grey-blue fill, faint ink, grey rim; it does not move.
- **Text link:** bold, underlined 4px below the baseline, deep blue on white and white at 1.2rem on the blue ground, with a 48px minimum hit height.

### Answer options
Buttons that hold an answer rather than an action, so they are white and left-aligned.
- **Style:** white, navy lettering in the label face, 4px rim, 7px edge, 18px radius, at least 66px tall. A leading 34px ringed letter or a 38px lamp; a trailing 30px tick or cross once marked.
- **States:** picked (navy with white), right (right wash, ink and rim), wrong (wrong wash and ink, red rim, a 400ms sideways shake). Unchosen options fade to 55% once the question is marked.
- **Two-up:** yes/no style questions sit in two centred columns, 76px tall.

### Chips
- **Style:** white pill, 3px navy outline, bold label, at least 52px tall.
- **State:** selected fills navy with white text; press scales to 0.95. The 1 to 5 confidence scale uses the same control with a 12px radius and display numerals in five equal columns.

### Cards / Containers
- **Navy board:** navy field, 5px white border, 26px radius, board ledge. White headings, orange emphasis, a 110px by 7px leaf-green stroke that draws in under the headline.
- **White board and question card:** white, no border, 26px radius, board ledge.
- **Level header:** a band in the level colour across the top of a white board (full bleed, top corners rounded), with a 46px white numeral disc and the level name.
- **Inner cards:** note (wash fill, 12px radius, no outline); lamp and say-this cards (state wash, 3px navy outline, 18px radius).

### Inputs / Fields
- **Style:** white, 3px navy outline, 12px radius, at least 58px tall, 1.15rem navy text, label above in bold navy, optional hint in muted ink.
- **Focus:** a 4px outline offset 2px to 3px on every focusable element. The build draws it in amber, which measures under 3:1 against both white and the blue ground; treat the colour as unsettled and do not copy it forward.
- **Error:** a wrong-wash block with wrong ink in bold, 12px radius, below the fields.
- **Pledge check:** a 44px box with a 4px navy outline and 12px radius inside a full-width outlined row; checked turns the box leaf green with a tick that springs in and the row right-wash.

### Navigation
- **Top bar:** sticky, white, logo left; right side holds the navy "n of 5 mottos" pill and a 48px round sound toggle with a 3px navy outline (muted state: wash fill, faint ink).
- **Level list:** full-width pressable rows with the enamel edge, each with a 64px disc in the level colour, the level name in the display face, one line of description and a state at the right: stars when done, an orange outlined "next" pill on the wash-filled current row, a lock when unavailable (grey fill and rim, no press).
- **In a level:** a round white-outlined close control and the segmented meter (white for now, leaf green for done, amber for missed). Lessons page with dots; the current dot stretches to a 30px navy bar.

### Motto plate and signboard (signature)
A rule becomes a plate. Unearned, it is a white tile with a dashed outline and a faint numeral. Earned, the whole plate takes its level colour with a 4px navy outline, the signwriter's inset line, and the motto in the display face with a drop shade. On the reward screen the plate appears at signboard size (6px white border, 26px radius, at least 38vh tall) under a blank dashed cover that wipes away left to right in 1.05s after a 0.35s pause, as if brushed in. The same plates are drawn onto the certificate and the shareable card.

### Feedback sheet (signature)
After an answer, a sheet rises from the bottom edge on a spring (damping 0.8, response 0.3s) and stays until the learner taps its button. Right is the right wash with a tick, a display-face verdict and a green button; wrong is the wrong wash with a cross and the primary button. The explanation is navy at 1.15rem. It leaves in 190ms.

### Motion
Motion confirms an action or marks a win. Screens enter with a 14px rise and fade over 360ms on cubic-bezier(.16, 1, .3, 1). Presses take 90ms. Stars pop in 150ms apart. The paint wipe is the one long movement and belongs to winning a motto. With reduced motion every animation collapses to a short fade.

## Do's and Don'ts

### Do:
- **Do** keep the page a flat coat of CPHI Blue with boards on top; announce on navy, read on white.
- **Do** give every pressable control the 4px navy rim and 7px solid lower edge, and let it drop 5px on press.
- **Do** keep tap targets at 48px or more, primary actions at 60px or more, and body text at 1.125rem.
- **Do** pair every status colour with a word and a shape or icon.
- **Do** set mottos, headings, numerals and button labels in Lilita One and everything read in Atkinson Hyperlegible, in sentence case.
- **Do** give a level its whole plate in its own colour, in the fixed order orange, deep blue, leaf green, navy, sky.
- **Do** use Deep Blue for links and blue lettering, and keep white text on the blue ground bold and at least 1.2rem.
- **Do** hold feedback on screen until the learner chooses to move on.
- **Do** draw icons as inline SVG strokes in the current colour.
- **Do** honour reduced motion with fades and keep the 640px single column at every width.

### Don't:
- **Don't** add a mascot, a winding lesson path or a character voice; the reward is a painted motto.
- **Don't** fall back to a grey slideshow of bullet points; every rule is practised and then painted.
- **Don't** use gradients, textures or photographs for surfaces; fields are flat paint.
- **Don't** put a solid opaque lower edge on anything that cannot be pressed, or offset it sideways.
- **Don't** use the drop shade on headings, buttons or body text; it belongs to motto lettering on a coloured plate.
- **Don't** set CPHI Blue as text on white, or put body-size regular-weight text straight on the blue ground.
- **Don't** set a question or an explanation in Lilita One.
- **Don't** use a level colour as a thin accent stripe or tint on a white card.
- **Don't** use red for a button, or let colour be the only difference between two states.
- **Don't** dismiss feedback on a timer.
