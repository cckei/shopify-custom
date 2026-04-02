# Design System Document: Editorial E-Commerce Excellence

## 1. Overview & Creative North Star: "The Digital Atelier"
This design system is built to transform a standard e-commerce transaction into a curated, high-end editorial experience. Our Creative North Star is **"The Digital Atelier"**—a space that feels bespoke, intentional, and human. 

To move beyond the "Shopify template" look, we reject the rigid, boxed-in grid. Instead, we embrace **intentional asymmetry** and **tonal depth**. Large-scale imagery should bleed into surrounding whitespace, and typography should be treated as a lead design element rather than just a vehicle for information. By using the spacing scale to create "breathing room" (e.g., using `spacing.24` for section headers), we signal to the user that the brand is confident enough to let the product speak for itself.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a deep, professional "Midnight Forest" (`primary: #001411`), balanced by an organic, paper-like neutral (`background: #f9f9f7`).

### The "No-Line" Rule
To maintain a premium feel, **1px solid borders are prohibited for sectioning.** Boundaries must be defined through:
*   **Background Shifts:** Transitioning from `surface` to `surface-container-low` to define a new content area.
*   **Whitespace:** Using the `spacing.16` or `spacing.20` tokens to create natural separation.

### Surface Hierarchy & Nesting
Think of the UI as physical layers of fine stationery. 
*   **Base:** `background` (#f9f9f7)
*   **Secondary Content Areas:** `surface-container-low` (#f4f4f2)
*   **Floating Elements/Cards:** `surface-container-lowest` (#ffffff)
This "nested" approach creates depth without the visual "noise" of lines.

### Glass & Gradient Rule
For high-interaction areas or floating navigation, utilize **Glassmorphism**. Combine `surface` colors at 80% opacity with a `backdrop-blur` of 12px. For primary CTAs, apply a subtle linear gradient from `primary` (#001411) to `primary_container` (#0f2a26) to give the button a "weighted," expensive feel.

---

### 3. Typography: The Editorial Voice
We use a high-contrast pairing: **Noto Serif** for authority and elegance, and **Manrope** for modern utility.

*   **Display (notoSerif):** Use `display-lg` (3.5rem) for hero statements. Tighten letter-spacing slightly (-0.02em) to create a custom, "logotype" feel.
*   **Headlines (notoSerif):** Use `headline-md` (1.75rem) for product categories. This brings a "magazine" quality to the shopping experience.
*   **Body (manrope):** Use `body-lg` (1rem) for product descriptions. Ensure a line-height of at least 1.6 to maintain the "Sophisticated" aesthetic.
*   **Labels (manrope):** Use `label-md` in all-caps with 0.1em letter-spacing for UI micro-copy (e.g., "ADD TO CART") to provide a functional, architectural contrast.

---

## 4. Elevation & Depth
In this system, elevation is a whisper, not a shout.

*   **Tonal Layering:** Instead of shadows, move from a `surface-container-low` section to a `surface-container-lowest` card. This creates a "soft lift."
*   **Ambient Shadows:** If a card must float over a busy image, use an extra-diffused shadow: `box-shadow: 0 20px 40px rgba(26, 28, 27, 0.06)`. The tint is derived from `on_surface` to keep it natural.
*   **The Ghost Border:** If a border is required for accessibility, use `outline_variant` at **15% opacity**. Never use a 100% opaque border.
*   **Roundedness:** Stick to the `md` (0.375rem) or `lg` (0.5rem) tokens. Avoid `full` except for status chips; we want the UI to feel structured, not bubbly.

---

## 5. Components

### Buttons
*   **Primary:** Background: `primary` to `primary_container` gradient. Text: `on_primary`. Radius: `md`. High-end feel with a subtle `2px` hover lift.
*   **Secondary:** Background: `transparent`. Border: `Ghost Border`. Text: `on_surface`.
*   **Tertiary:** Text: `on_surface` with a `2px` underline in `surface_tint`.

### Cards (Product & Content)
*   **Rule:** Forbid divider lines.
*   **Layout:** Use `surface-container-lowest` for the card body. Images should have a `0.25rem` (DEFAULT) radius and sit within a `spacing.3` padding.
*   **Typography:** Product titles in `title-md`, prices in `label-md`.

### Input Fields
*   **Style:** Minimalist. Only a bottom border using `outline_variant` (20% opacity). When focused, the border transitions to `primary` with a subtle `surface_container` background fill.

### Refined Navigation (Custom)
*   **Editorial Header:** A floating header using the Glassmorphism rule. Use `spacing.5` for vertical padding to give the logo room to breathe.
*   **Quick-View Drawer:** Use `surface_container_highest` for the backdrop overlay at 40% opacity to create a sophisticated "dimming" effect rather than a black mask.

---

## 6. Do's and Don'ts

### Do:
*   **Use Asymmetry:** Offset product images from the center to create a dynamic, editorial feel.
*   **Respect the Spacing Scale:** If in doubt, add more space. Use `spacing.12` as your default vertical gap between sections.
*   **High-Quality Imagery:** This system relies on "Sanity-managed" high-resolution photography. Treat the UI as a frame for the art.

### Don't:
*   **Don't use pure black:** Use `primary` (#001411) or `on_surface` (#1a1c1b) for text and accents. Pure black (#000000) is too harsh for this palette.
*   **Don't use 1px dividers:** If you need to separate content, use a `surface_container` background block or increased whitespace.
*   **Don't crowd the screen:** Avoid "Information Density." If a page feels busy, move secondary details into a tooltip or an accordion.

### Accessibility Note:
Ensure that all text on `surface_container` variants meets a 4.5:1 contrast ratio by using the `on_surface_variant` and `on_surface` tokens appropriately. High-end design must never sacrifice the ability for all users to navigate comfortably.