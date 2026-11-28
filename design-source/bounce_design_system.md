---
name: "BOUNCE Editorial Sports Design System"
description: "Bold editorial basketball tournament and sports experience design system pairing burnt-orange energy with crisp white gallery sections and deep charcoal contrast."
---

## Overview

BOUNCE is an international basketball tournament and athletic experience brand. Its visual language blends high-impact editorial sports photography with oversized condensed display typography, generous negative space, and a rhythmic alternation between vibrant burnt-orange, clean gallery white, and deep charcoal-black surfaces.

The interface is built for athletes, tournament organizers, and sports enthusiasts. It feels energetic, disciplined, and unmistakably premium—relying on intentional photographic crops, pill-shaped action controls with circular arrow badges, and two-tone editorial headlines rather than generic SaaS cards or decorative gradients.

## Colors

The palette anchors on a vibrant burnt-orange brand hue (`brand-orange`) paired with high-contrast semantic roles derived for light and dark surfaces. White sections use crisp neutral surfaces with subtle warm-gray secondary text (`muted-ink`) for two-tone editorial headlines. Dark sections (such as the footer and translucent event overlays) use deep charcoal (`brand-dark`) rather than pure black to preserve legibility.

```yaml
colors:
  brand-orange: "#C94217"
  brand-orange-hover: "#B23710"
  brand-dark: "#161616"
  brand-dark-elevated: "#242424"
  muted-ink: "#8C8986"
  light:
    primary: "#AB2E00"
    on-primary: "#FFFFFF"
    primary-container: "#D94E22"
    on-primary-container: "#121212"
    secondary: "#944932"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFDBD1"
    on-secondary-container: "#591C09"
    tertiary: "#161616"
    on-tertiary: "#FFFFFF"
    surface: "#FFFFFF"
    surface-container-low: "#F7F6F4"
    surface-container: "#EFECE9"
    surface-container-high: "#E6E2DE"
    on-surface: "#161616"
    on-surface-variant: "#6B6763"
    outline: "#8D8884"
    outline-variant: "#E2DFDC"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
  dark:
    primary: "#FFB59F"
    on-primary: "#5F1600"
    primary-container: "#D94E22"
    on-primary-container: "#121212"
    secondary: "#FFB59F"
    on-secondary: "#591C09"
    secondary-container: "#76321D"
    on-secondary-container: "#FFDBD1"
    tertiary: "#FFFFFF"
    on-tertiary: "#161616"
    surface: "#161616"
    surface-container-low: "#1E1E1E"
    surface-container: "#262626"
    surface-container-high: "#303030"
    on-surface: "#F5F3F1"
    on-surface-variant: "#B5B0AC"
    outline: "#736E6A"
    outline-variant: "#383533"
    error: "#FFB4AB"
    on-error: "#690005"
```

## Typography

A high-contrast pairing of **Oswald** for monumental, condensed athletic display wordmarks and **Lexend** for clean, geometric editorial headings and highly legible body copy, supported by **Red Hat Mono** for countdown timers, section indices, and tabular statistics.

```yaml
typography:
  display-xl:
    fontFamily: "Oswald"
    fontSize: 300px
    fontWeight: 700
    lineHeight: 250px
    letterSpacing: -4px
  display-xl-mobile:
    fontFamily: "Oswald"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Oswald"
    fontSize: 72px
    fontWeight: 700
    lineHeight: 74px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Oswald"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-xl:
    fontFamily: "Lexend"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 52px
    letterSpacing: -0.8px
  headline-xl-mobile:
    fontFamily: "Lexend"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Lexend"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Lexend"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Lexend"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "Lexend"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Lexend"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lexend"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lexend"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Lexend"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Lexend"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-md:
    fontFamily: "Lexend"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

The website uses a full-bleed section rhythm (burnt-orange hero, white editorial sections, burnt-orange CTA, charcoal footer) with a centered 12-column max-width container (`1280px`) and generous vertical breathing room. A strict 8px spacing scale governs all gutters, card padding, and section intervals.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  gutter-2xl: 48px
  section: 80px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on surface color contrast (burnt-orange, white, soft warm-gray containers, and deep charcoal) and layered photographic composition rather than heavy drop shadows. Subtle hairline dividers (`outline-variant`) separate accordion rows and stat blocks. Translucent dark overlays on featured event photography use low-opacity charcoal (`rgba(22, 22, 22, 0.72)`) to guarantee text legibility.

## Shapes

Pill shapes (`full`) define all primary CTA buttons, section indicator pills, and navigation action controls. Photography containers and feature cards use generous, consistent rounded corners (`lg` and `xl`) to soften the bold geometric typography.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp, athletic, and immediate. Pill buttons translate their inner arrow badge smoothly on hover, accordion panels expand cleanly, and imagery scales subtly within overflow-hidden frames.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Energetic, confident, and editorial. Short, punchy sentences that evoke the sound of the court and the thrill of competition.
- **Capitalisation:** All-caps for the monumental `BOUNCE` brand wordmark; sentence case for editorial headlines and navigation; crisp action verbs for pill CTAs (`Start Your Journey`, `Get Started`, `Join With Us`, `Explore All`, `Contact Us`).
- **Numbers:** Tabular figures (`tabular-nums`) for all statistics (`100%`, `5,000+`), section indices (`01`, `02`), and event countdowns (`6d 23h 15m`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
