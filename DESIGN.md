---
name: ÉliteMisión Identity
colors:
  surface: '#141313'
  surface-dim: '#141313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2b2a2a'
  surface-container-highest: '#353434'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c9c6c5'
  primary: '#c9c6c5'
  on-primary: '#313030'
  primary-container: '#0d0d0d'
  on-primary-container: '#7c7a7a'
  inverse-primary: '#5f5e5e'
  secondary: '#c8c6c5'
  on-secondary: '#303030'
  secondary-container: '#474746'
  on-secondary-container: '#b6b5b4'
  tertiary: '#cac6c3'
  on-tertiary: '#32302f'
  tertiary-container: '#0e0d0c'
  on-tertiary-container: '#7d7a78'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#e4e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e6e1df'
  tertiary-fixed-dim: '#cac6c3'
  on-tertiary-fixed: '#1d1b1a'
  on-tertiary-fixed-variant: '#484645'
  background: '#141313'
  on-background: '#e5e2e1'
  surface-variant: '#353434'
typography:
  display-2xl:
    fontFamily: Montserrat
    fontSize: 80px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-2xl-mobile:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '800'
    lineHeight: '1.3'
  body-lg:
    fontFamily: JetBrains Mono
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  cta:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '800'
    lineHeight: '1.0'
    letterSpacing: 0.05em
spacing:
  base: 8px
  xs: 4px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
  max-width: 1280px
  columns: '12'
  gutter: 24px
---

## Brand & Style

This design system embodies the "ÉliteMisión" philosophy: the intersection of peak physical performance and psychological resilience. The brand personality is disciplined, exclusive, and uncompromising. It targets high-achievers who value precision over decoration.

The visual style is **High-Contrast Minimalism** with a **Technological Edge**. It utilizes a dark, "Obsidian" environment to create a focused, immersive experience where content is prioritized. The "Elite" aesthetic is achieved through expansive negative space, razor-sharp borders, and a stark monochromatic base punctuated by a singular, high-energy Fuchsia accent. The interface should feel like a high-end performance dashboard—functional, sophisticated, and authoritative.

## Colors

The palette is strictly governed to maintain a premium, high-performance atmosphere. 

- **Obsidian (#0D0D0D):** The primary canvas. It provides deep blacks that make the typography and accent colors vibrate.
- **Anthracite (#2A2A2A):** Used for structural depth. This is reserved for card backgrounds, section offsets, and UI containers to provide subtle separation without breaking the dark mode immersion.
- **Platinum (#F2F2F2):** The primary ink. High-contrast white for maximum legibility and impact.
- **Fuchsia (#FF0080):** The surgical strike. Use this color with extreme restraint. It is reserved for primary Calls to Action (CTAs), active states, and critical data highlights.
- **Slate (#8E8E8E):** For de-emphasized metadata, secondary descriptions, and placeholder states.
- **BorderLow (#3A3A3A):** A low-key stroke used to define boundaries and grids without adding visual noise.

## Typography

The typographic system creates a tension between the aggressive, urban weight of **Montserrat** and the technical, precise nature of **JetBrains Mono** (utilized as the preferred high-quality alternative to Roboto Mono).

**Display and Headings** use Montserrat 800. They should be set with tight tracking to feel like a singular block of power. For the hero section, use `display-2xl`. 

**Body and Technical Data** use JetBrains Mono. This reinforces the "psychological and fitness coaching" aspect as a science-backed, data-driven mission.

**Labels** should always be uppercase with generous letter spacing to evoke a sense of professional categorization and elite organization.

## Layout & Spacing

The layout is built on a rigorous **8px base system** within a **12-column fixed grid** (1280px max-width). 

- **Desktop (1024px+):** 12 columns, 24px gutters, 64px side margins.
- **Tablet (768px - 1023px):** 8 columns, 16px gutters, 32px side margins.
- **Mobile (Up to 767px):** 4 columns, 16px gutters, 16px side margins.

Whitespace is used as a luxury element. Section vertical padding should default to `xl` (128px) to allow the "Elite" aesthetic to breathe. Use `md` (32px) for internal card padding to maintain a structured, dense information feel. Components should align strictly to the grid edges to emphasize the "High-Performance" mission-driven structure.

## Elevation & Depth

This design system avoids traditional shadows in favor of **Tonal Layering and Sharp Borders**.

- **Level 0 (Floor):** Obsidian (#0D0D0D). The base for all primary content.
- **Level 1 (Cards/Containers):** Anthracite (#2A2A2A) with a solid 1px BorderLow (#3A3A3A) stroke. 
- **Level 2 (Interaction):** Elements do not "lift" via shadows; instead, they change border color to Fuchsia or fill color to Platinum.

Depth is communicated through the contrast between the deep background and the hairline borders. Avoid all blurs or gradients; the aesthetic must remain "flat but structured."

## Shapes

The shape language is strictly **Sharp (0px)**. 

Rounded corners are seen as soft and approachable; ÉliteMisión is disciplined and rigorous. Every button, input field, and card must have 90-degree corners. This creates an architectural, brutalist-inspired structure that reflects the high-performance nature of the coaching services.

## Components

### Buttons
- **Primary:** Solid Fuchsia (#FF0080) background, Obsidian (#0D0D0D) text, Montserrat 800. No border. Hover state: Shift to Platinum background.
- **Secondary:** Transparent background, 2px Platinum border, Platinum text. Hover state: 2px Fuchsia border, Fuchsia text.

### Cards
- **Performance Card:** Anthracite (#2A2A2A) background with a 1px BorderLow (#3A3A3A) stroke. Content inside is aligned to the top-left to maximize whitespace.
- **Service Card:** Includes a Fuchsia top-border (2px) to denote active or featured status.

### Inputs & Forms
- **Fields:** Dark Obsidian background, 1px BorderLow stroke. Text in JetBrains Mono. On focus, the bottom border only turns Fuchsia (2px).
- **Labels:** Always appear above the field in `label-caps` (Slate).

### Data Visuals
- Use Fuchsia for progress bars and performance metrics. 
- Use Slate for "background" or "target" metrics to maintain focus on current achievement.

### Dividers
- 1px solid BorderLow. For major section breaks, use a 1px solid Slate line at 20% opacity to ensure the "Obsidian" depth is not overly cluttered.