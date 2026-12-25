```markdown
# Design System Document: High-End Fullstack Portfolio

## 1. Overview & Creative North Star: "The Neon Architect"

This design system is built for the developer who views code as a structural art form. Moving away from the generic, flat "SaaS" aesthetic, we adopt a Creative North Star of **"The Neon Architect."** 

This system balances the weight of deep, brutalist foundations with the ethereal lightness of glass and glowing energy. We break the "template" look through **intentional asymmetry**: utilizing large, off-center display type and overlapping elements that break the container's bounds. The experience should feel like a high-end editorial magazine from a near-future cyberpunk setting—sophisticated, authoritative, and pulsing with technical precision.

---

## 2. Colors & Surface Philosophy

The palette is rooted in absolute depth, using a hierarchy of dark tones to create a sense of infinite space.

### The Palette (Material Design Convention)
*   **Primary (Electric):** `primary: #adc6ff` | `primary_container: #4d8eff`
*   **Secondary (Cyan):** `secondary: #4cd7f6` | `secondary_container: #03b5d3`
*   **Neutral/Surfaces:** 
    *   `surface: #131313` (The base)
    *   `surface_container_lowest: #0e0e0e` (Deepest insets)
    *   `surface_container_high: #2a2a2a` (Raised layers)
*   **Typography:** `on_surface: #e5e2e1` | `on_surface_variant: #c2c6d6`

### The "No-Line" Rule
Standard 1px borders are strictly prohibited for defining sections. To create separation, use **Tonal Transitions**. A section shift should be felt through a change from `surface` to `surface_container_low`. If a boundary is required, it must be an implicit edge created by a shift in background luminance, not a stroke.

### Surface Hierarchy & Nesting
Think of the UI as layers of smoke and glass.
1.  **The Void (Background):** A gradient from `#0a0a0a` to `#1a1a1a` across the viewport.
2.  **The Plate (Section):** A `surface_container_low` area that sits softly on the void.
3.  **The Artifact (Card):** A `surface_container_highest` element that uses a subtle `primary` glow instead of a border.

### The "Glass & Gradient" Rule
To elevate CTAs and Hero sections, use **Signature Textures**. Instead of flat `primary` fills, use a 45-degree linear gradient from `primary` to `secondary_container`. Apply a `backdrop-blur` of 12px to floating navigation elements to create the "Glassmorphism" effect, allowing the background grid patterns to bleed through.

---

## 3. Typography: Editorial Authority

We use a tri-font system to create a bespoke, high-contrast hierarchy.

*   **Display (Manrope):** Massive, bold, and slightly tracked-in (-2%). Used for hero statements and section numbers. It conveys the "Architect" side of the brand.
*   **Body (Inter):** Clean, highly legible, and neutral. Used for descriptions and technical details.
*   **Technical Labels (Space Grotesk):** Monospace-adjacent feel. Used for code snippets, chips, and metadata.

| Role | Font | Size | Weight | Use Case |
| :--- | :--- | :--- | :--- | :--- |
| `display-lg` | Manrope | 3.5rem | 800 | Hero Headlines |
| `headline-md` | Manrope | 1.75rem | 600 | Section Titles |
| `body-md` | Inter | 0.875rem | 400 | Project Descriptions |
| `label-md` | Space Grotesk | 0.75rem | 500 | Tech Stack / Tags |

---

## 4. Elevation & Depth: Tonal Layering

We abandon traditional drop shadows in favor of **Ambient Light**.

*   **The Layering Principle:** Use `surface_container_lowest` for embedded code editors to make them feel "carved into" the page. Use `surface_container_high` for interactive cards to make them feel "raised" toward the user.
*   **Ambient Shadows:** For floating elements, use a shadow with a 40px blur, 0px offset, and 6% opacity, using the `primary` token color. This creates a "glow" rather than a "shadow."
*   **The Ghost Border Fallback:** If accessibility requires a border, use `outline_variant` at **15% opacity**. It should be a whisper of a line, barely felt.
*   **Glassmorphism:** Navigation bars and modals must use `surface_container_low` at 70% opacity with a `saturate(180%) blur(20px)` filter.

---

## 5. Components

### Buttons
*   **Primary:** A gradient fill (`primary` to `secondary_container`). On hover, increase the `surface_tint` intensity (glow). No border.
*   **Secondary:** Ghost style. `outline` at 20% opacity. On hover, the background fills with a 5% `primary` tint.
*   **Tertiary:** Text only in `secondary`, all caps, `label-md` styling.

### Cards & Projects
*   **Rule:** Forbid divider lines. Use `0.75rem (xl)` corner radius. 
*   **Interaction:** On hover, the card should scale to 1.02, and the `outline` opacity should increase from 10% to 40% using the `secondary` color.
*   **Glow:** Apply a subtle `primary` box-shadow (soft glow) only on hover.

### Input Fields
*   **Base:** `surface_container_highest` fill, no border.
*   **Focus:** A 1px `secondary` ghost border appears, accompanied by a 4px `secondary` outer glow. The label (Space Grotesk) shifts to `primary`.

### Navigation Grid
*   Include a subtle background SVG grid pattern (100px x 100px) using the `outline_variant` at 5% opacity. This reinforces the "Architect" theme.

---

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical layouts (e.g., a massive `display-lg` title on the left and a small `body-md` paragraph on the far right).
*   **Do** use "Cyan" (`secondary`) for interactive highlights and "Electric Blue" (`primary`) for structural accents.
*   **Do** lean into whitespace (or "darkspace"). Allow elements to breathe.

### Don't
*   **Don't** use 100% opaque, high-contrast borders. It kills the "Neon Architect" atmosphere.
*   **Don't** use standard "drop shadows" (Black/Grey). Only use tinted ambient glows.
*   **Don't** use generic sans-serifs for labels. Stick to Space Grotesk to maintain the technical, developer-centric edge.
*   **Don't** use dividers. If you feel the need for a line, use a 32px vertical spacer instead.