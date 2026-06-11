---
name: Dark Industrial
colors:
  surface: '#0e0e0e'
  surface-dim: '#0e0e0e'
  surface-bright: '#2a2d2d'
  surface-container-lowest: '#000000'
  surface-container-low: '#121314'
  surface-container: '#181a1a'
  surface-container-high: '#1e2020'
  surface-container-highest: '#242627'
  on-surface: '#e5e5e6'
  on-surface-variant: '#aaabab'
  inverse-surface: '#fbf9f8'
  inverse-on-surface: '#555555'
  outline: '#747676'
  outline-variant: '#464849'
  surface-tint: '#c8c6c5'
  primary: '#c8c6c5'
  on-primary: '#404040'
  primary-container: '#474746'
  on-primary-container: '#d2d0cf'
  inverse-primary: '#605f5e'
  secondary: '#ff7261'
  on-secondary: '#4a0001'
  secondary-container: '#7e0003'
  on-secondary-container: '#ffa99d'
  tertiary: '#7d98ff'
  on-tertiary: '#00195b'
  tertiary-container: '#0356ff'
  on-tertiary-container: '#ffffff'
  error: '#ee7d77'
  on-error: '#490106'
  error-container: '#7f2927'
  on-error-container: '#ff9993'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#d6d4d3'
  on-primary-fixed: '#403f3f'
  on-primary-fixed-variant: '#5c5b5b'
  secondary-fixed: '#ffdad5'
  secondary-fixed-dim: '#ffc7bf'
  on-secondary-fixed: '#850003'
  on-secondary-fixed-variant: '#b61511'
  tertiary-fixed: '#0356ff'
  tertiary-fixed-dim: '#004be4'
  on-tertiary-fixed: '#ffffff'
  on-tertiary-fixed-variant: '#cad3ff'
  primary-dim: '#bab8b8'
  secondary-dim: '#ff7261'
  tertiary-dim: '#3467ff'
  error-dim: '#bb5551'
  background: '#0e0e0e'
  on-background: '#e5e5e6'
  surface-variant: '#242627'
typography:
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
---

# Design System Document

## Visual Identity
The brand identity has shifted from a vibrant, high-energy aesthetic to a "Dark Industrial" aesthetic. It is characterized by a sophisticated, high-contrast, and technical feel. The personality is authoritative, precise, and modern, drawing heavily from Modern Minimalism and Brutalist influences. It evokes a sense of focused productivity and high-performance utility.

## Colors
The system now operates in a native **dark mode**. The primary color is a deep, near-black (#1a1a1a), serving as the foundation for surfaces and backgrounds. 

*   **Primary:** #1a1a1a (Dark Base)
*   **Secondary:** #e63b2e (Action Red)
*   **Tertiary:** #0055ff (Technical Blue)
*   **Neutral:** #4a4a4a (Structural Gray)

The "neutral" color variant ensures a desaturated, professional atmosphere. Deep blacks and grays are punctuated by sharp accent colors to guide user attention.

## Typography
The typography has been updated to reflect a more technical and geometric character. 

*   **Headline Font:** Space Grotesk
*   **Body Font:** Inter
*   **Label Font:** Space Grotesk

Space Grotesk provides a distinct, "engineer-chic" personality for headings and functional labels, while Inter ensures maximum legibility for long-form body text.

## Layout & Spacing
The layout follows a precise, grid-based approach. A base 8px unit (spacing: 2) governs all padding and margins. 

The spacing rhythm is tight and efficient, allowing for high information density. The layout adapts across mobile, tablet, and desktop with breakpoints at 600px and 1024px. Margins are consistent at 16px for mobile devices and scale to 32px for desktop environments.

## Elevation & Depth
Depth is communicated through tonal layers and low-contrast outlines. In this dark theme, higher elevation is represented by lighter surface grays. Physical shadows are minimized; instead, subtle 1px borders using the neutral palette (#4a4a4a) are used to define component boundaries and create a structured, architectural feel.

## Shapes
The system utilizes a **Soft** shape language (roundedness: 1). 
*   Standard components: 0.25rem (4px) corner radius.
*   Large containers: 0.5rem (8px) corner radius.

This subtle rounding maintains a disciplined, industrial aesthetic without being purely sharp.

## Components
*   **Buttons:** Primary buttons use high-contrast borders or solid secondary Red (#e63b2e) for high-impact actions.
*   **Cards:** Use a slightly lighter background than the main canvas with a 1px border (#4a4a4a).
*   **Inputs:** Dark backgrounds with subtle borders that brighten on focus. Use Space Grotesk for labels.
*   **Chips:** Small, technical-looking badges with 4px corner radius and tertiary Blue (#0055ff) accents for status indicators.