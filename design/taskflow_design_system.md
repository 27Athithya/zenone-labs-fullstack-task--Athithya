---
name: "TaskFlow Warm Earth"
description: "A warm, grounded productivity design system pairing deep espresso navigation with terracotta accents and sunlit cream surfaces."
---

## Overview

TaskFlow Warm Earth is a desktop-first productivity and task-management design system designed to feel calm, structured, and human. Instead of cold sterile grays, it pairs a deep espresso-brown navigation rail with sunlit cream canvases, crisp white elevated cards, and warm terracotta calls to action. The personality is competent, approachable, and focused—helping teams track deadlines, progress, and daily priorities without visual fatigue.

## Colors

The palette anchors on burnt terracotta (`primary`) for primary actions and active navigation states, supported by warm amber (`secondary`) for in-progress states, olive sage (`tertiary`) for completed milestones, and deep espresso (`sidebar`) for persistent navigation framing.

```yaml
colors:
  sidebar: "#3B1F16"
  on-sidebar: "#FFF8F6"
  sidebar-active: "#C65A1E"
  on-sidebar-active: "#0D0D0D"
  canvas-warm: "#FCF6EF"
  on-canvas-warm: "#2E140C"
  status-progress-bg: "#FDECCE"
  on-status-progress-bg: "#704800"
  status-completed-bg: "#E9F3DC"
  on-status-completed-bg: "#344E00"
  status-overdue-bg: "#FCE4DC"
  on-status-overdue-bg: "#93000A"
  status-todo-bg: "#F3ECE4"
  on-status-todo-bg: "#56433B"
  light:
    primary: "#9E4718"
    on-primary: "#FFFFFF"
    primary-container: "#9E4718"
    on-primary-container: "#FFD3C0"
    secondary: "#825500"
    on-secondary: "#FFFFFF"
    secondary-container: "#FEB648"
    on-secondary-container: "#704800"
    tertiary: "#365000"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#4C691A"
    on-tertiary-container: "#C5E889"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FCF6EF"
    on-background: "#2E140C"
    surface: "#FFF8F6"
    surface-dim: "#FFD0C1"
    surface-bright: "#FFF8F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF1ED"
    surface-container: "#FFE9E3"
    surface-container-high: "#FFE2DA"
    surface-container-highest: "#FFDBD0"
    on-surface: "#2E140C"
    surface-variant: "#F9DDD1"
    on-surface-variant: "#56433B"
    outline: "#897269"
    outline-variant: "#EADCD2"
    inverse-surface: "#47291F"
    inverse-on-surface: "#FFEDE8"
    inverse-primary: "#FFB695"
  dark:
    primary: "#FFB695"
    on-primary: "#571F00"
    primary-container: "#9E4718"
    on-primary-container: "#FFD3C0"
    secondary: "#FFB952"
    on-secondary: "#452B00"
    secondary-container: "#C38415"
    on-secondary-container: "#2A1800"
    tertiary: "#B0D276"
    on-tertiary: "#233600"
    tertiary-container: "#4C691A"
    on-tertiary-container: "#C5E889"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#240C05"
    on-background: "#FFDBD0"
    surface: "#240C05"
    surface-dim: "#240C05"
    surface-bright: "#513127"
    surface-container-lowest: "#1E0803"
    surface-container-low: "#2E140C"
    surface-container: "#331810"
    surface-container-high: "#3F2219"
    surface-container-highest: "#4C2D23"
    on-surface: "#FFDBD0"
    surface-variant: "#56433B"
    on-surface-variant: "#DCC1B6"
    outline: "#A48C82"
    outline-variant: "#56433B"
    inverse-surface: "#FFDBD0"
    inverse-on-surface: "#47291F"
    inverse-primary: "#9B4516"
```

## Typography

**Jost** provides crisp geometric clarity for page titles, KPI metrics, and section headings. **Instrument Sans** handles all UI labels, table rows, and metadata with high legibility at compact sizes. **Spline Sans Mono** is used for keyboard shortcuts and numeric identifiers.

```yaml
typography:
  display-lg:
    fontFamily: "Jost"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Jost"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Jost"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Jost"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Jost"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a persistent 240px left sidebar paired with a fluid main workspace on desktop (`1280px+`) and collapses the sidebar on smaller viewports. Content grids use 12-column tracks with 16px–20px gutters on a 4px/8px base rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 20px
  gutter-xl: 24px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on tonal contrast between the warm cream canvas (`#FCF6EF`) and crisp white cards (`#FFFFFF`) framed by subtle 1px warm borders (`#EADCD2`) and ultra-soft ambient shadows (`0 2px 10px rgba(46, 20, 12, 0.04)`).

## Shapes

Corners are friendly and softly rounded—cards use `14px`–`16px` (`lg`), interactive buttons and inputs use `10px` (`md`), and status badges and pills use full pill radii (`9999px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 10px
  lg: 14px
  xl: 18px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are brisk and understated. Hover states and filter switches settle in `120ms`, while panels and drawers enter over `220ms` with smooth deceleration.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is direct, encouraging, and concise. Headings use Title Case (`Weekly Productivity`, `Upcoming Deadlines`), table headers and filter labels stay scannable in 1–2 words, and dates use `MMM DD, YYYY` (`Jan 26, 2026`). Numbers and percentages use tabular figures for clean vertical alignment.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
