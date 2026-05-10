---
name: Vibrant Android System
colors:
  surface: '#f8fafa'
  surface-dim: '#d8dada'
  surface-bright: '#f8fafa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f4'
  surface-container: '#eceeee'
  surface-container-high: '#e6e8e8'
  surface-container-highest: '#e1e3e3'
  on-surface: '#191c1d'
  on-surface-variant: '#3c4a3f'
  inverse-surface: '#2e3131'
  inverse-on-surface: '#eff1f1'
  outline: '#6c7b6e'
  outline-variant: '#bbcabc'
  surface-tint: '#006d3c'
  primary: '#006d3c'
  on-primary: '#ffffff'
  primary-container: '#3ddb85'
  on-primary-container: '#005b31'
  inverse-primary: '#44e18a'
  secondary: '#0058bb'
  on-secondary: '#ffffff'
  secondary-container: '#1471e6'
  on-secondary-container: '#fefcff'
  tertiary: '#795900'
  on-tertiary: '#ffffff'
  tertiary-container: '#f5b700'
  on-tertiary-container: '#664a00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#67fea4'
  primary-fixed-dim: '#44e18a'
  on-primary-fixed: '#00210e'
  on-primary-fixed-variant: '#00522c'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc7ff'
  on-secondary-fixed: '#001a41'
  on-secondary-fixed-variant: '#004493'
  tertiary-fixed: '#ffdea0'
  tertiary-fixed-dim: '#fbbc09'
  on-tertiary-fixed: '#261a00'
  on-tertiary-fixed-variant: '#5c4300'
  background: '#f8fafa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e3'
typography:
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.5px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  gutter: 16px
  margin: 24px
---

## Brand & Style

This design system is built on the principles of clarity, intent, and modern utility. It draws heavily from the evolution of Android's visual language, focusing on a "Material You" philosophy where the interface feels personal yet professional. The brand personality is optimistic and efficient, prioritizing high-contrast white spaces to allow vibrant functional accents to guide the user's eye.

The design style is **Corporate / Modern**, leaning into the airy aesthetics of Material 3. It utilizes a rhythmic use of whitespace to reduce cognitive load, making the interface feel lightweight even when displaying complex data. The emotional response is one of reliability and ease, positioning the product as a sophisticated tool that doesn't sacrifice personality.

## Colors

The palette is anchored by a high-contrast white background (#FFFFFF) to ensure a "bright and clean" appearance. The primary accent is the iconic Android Green, used for key actions and success states. Secondary tones utilize Google’s signature Blue for links and informative callouts, while a Tertiary Gold provides warmth for warnings or highlights.

Neutral tones are strictly cool-greys to maintain a professional "tech" feel. Surface colors utilize very subtle tints of the primary color to create a cohesive "dynamic color" effect typical of modern Android environments.

- **Primary:** Android Green (#3DDB85) - Action-oriented, vibrant.
- **Secondary:** Material Blue (#1A73E8) - Reliable, institutional.
- **Surface:** Off-white/Light Grey (#F8F9FA) - Used for cards and containers to subtly separate from the background.

## Typography

This design system uses a pairing of **Manrope** for headlines and **Inter** for body text. Manrope provides the clean, geometric quality of Google Sans with a slightly more modern, professional character. Inter is chosen for its exceptional legibility at small sizes and its neutral, systematic aesthetic.

Hierarchy is established through weight and size rather than color. Headlines use a tighter letter-spacing and heavier weights to command attention, while body text maintains a generous line height to support the "airy" feel of the system. Label styles are used for buttons, tags, and navigation elements, often utilizing a slightly increased letter-spacing for clarity.

## Layout & Spacing

The layout follows a **Fluid Grid** model based on an 8px rhythmic grid. On mobile and tablet, the system uses a standard 4 to 8 column layout, expanding to a 12-column grid for desktop. 

Spacing is intentionally generous. Layouts should prioritize large internal paddings (24px+) within cards and containers to maintain the "airy" aesthetic. Vertical rhythm is strictly enforced using the 4px base unit, ensuring that all elements align to a consistent baseline. Gutters are kept at 16px to maintain density without feeling cluttered.

## Elevation & Depth

Depth is communicated through **Tonal Layers** supplemented by **Ambient Shadows**. This design system avoids harsh, dark shadows in favor of soft, diffused elevations that feel like natural light.

1.  **Level 0 (Base):** Pure white background.
2.  **Level 1 (Surface):** Subtle tint (Neutral 50) used for search bars or background cards. No shadow.
3.  **Level 2 (Cards/Menus):** Soft shadow with a large blur radius (e.g., 8px-12px) and low opacity (5-10%). These elements appear to float slightly above the base.
4.  **Level 3 (Modals/Overlays):** Stronger elevation with a 16px-24px blur radius.

Instead of heavy borders, the system uses tonal shifts to define boundaries, keeping the interface looking "soft" and approachable.

## Shapes

The design system utilizes **Rounded** geometry. This level of curvature (8px base radius) is a hallmark of modern Android interfaces, removing visual tension and making the software feel more "organic."

- **Standard Elements (Buttons, Inputs):** 0.5rem (8px)
- **Large Elements (Cards, Modals):** 1.0rem (16px)
- **Extreme Elements (Navigation Drawers, Sheets):** 1.5rem (24px)

Circular shapes are reserved exclusively for Floating Action Buttons (FABs) and user avatars to create a distinct functional contrast.

## Components

### Buttons
Primary buttons use the Android Green background with high-contrast white text. They should feature a "ripple" interaction effect upon press. Secondary buttons use a tonal background (a light tint of the primary color) or a simple outline.

### Cards
Cards are the primary container for information. They feature a 16px corner radius and Level 2 elevation. They should not have borders; instead, they use a subtle light-grey surface color to distinguish themselves from the white background.

### Inputs
Fields use a "Filled" style with a 0.5rem top-radius and a prominent 2px bottom-border highlight when focused. The focus color must be the Primary Android Green.

### Chips
Chips are highly rounded (Pill-shaped) and used for filtering or tags. They utilize a light-neutral background with 12px horizontal padding and 6px vertical padding.

### Floating Action Button (FAB)
A hallmark of this system, the FAB should be a large, circular button with Level 3 elevation, housing a single prominent icon. It should follow the Primary or Secondary color theme.

### Lists
Lists are "edge-to-edge" with subtle horizontal dividers. They should include high-contrast icons or avatars on the leading edge to provide visual anchors.