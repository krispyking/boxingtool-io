# BoxingTOOL.io — Component Library

## Quick Start

Link the design tokens CSS, then use the component classes:

```html
<link rel="stylesheet" href="../tokens/design-tokens.css">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

## Components

### Buttons
| Class | Use Case |
|---|---|
| `.btn.btn-primary` | Main CTAs — cyan background, navy text |
| `.btn.btn-secondary` | Secondary actions — outlined |
| `.btn.btn-copper` | Accent CTAs — copper background |
| `.btn-sm` / `.btn-lg` | Size modifiers |

### Cards
| Class | Use Case |
|---|---|
| `.card` | Generic content card with hover state |
| `.stat-card` | Metric display (speed, accuracy, power) |
| `.fighter-card` | Fighter profile with banner + avatar |
| `.pricing-card` | Pricing tier (add `.featured` for highlighted) |
| `.viz-container` | Data visualization wrapper |

### Data Visualization
| Component | Description |
|---|---|
| `.bar-chart` | Flex-based bar chart (punch speed by type) |
| `#heatmap` | CSS Grid heatmap (strike zone accuracy) |
| `.ring-chart` | SVG donut chart (punch distribution) |
| `.combo-timeline` | Horizontal punch sequence with timing |
| `.progress-bar` | Simple progress indicator |

### Forms
| Class | Description |
|---|---|
| `.form-group` | Wrapper for label + input |
| `.form-label` | Input label |
| `.form-input` | Text/select input with focus glow |

### Badges
| Class | Color |
|---|---|
| `.badge.badge-cyan` | Cyan (Jab, divisions) |
| `.badge.badge-copper` | Copper (Cross, tiers) |
| `.badge.badge-success` | Green (connected, passing) |
| `.badge.badge-danger` | Red (critical, failing) |

### Tables
Use `.data-table` for leaderboards and data grids.

## Dark/Light Mode

Set `data-theme="dark"` or `data-theme="light"` on `<html>`.
All semantic colors auto-switch via CSS custom properties.

## Breakpoints

| Name | Width | Behavior |
|---|---|---|
| Mobile | ≤768px | Single column, sidebar hidden |
| Tablet | 769–1024px | 2-column grids |
| Desktop | 1025–1440px | Full 3-4 column layout |

## CSS Variables (Tailwind-style mapping)

```
--bt-navy     → brand primary
--bt-cyan     → accent / interactive
--bt-copper   → warm accent / CTA alternate
--bt-steel    → neutral / secondary
```
