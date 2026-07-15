# bolly — Frontend Development Assignment

WordPress + Elementor landing page recreation of the **bolly** Clarify Shampoo reference design, with an interactive WebGL 3D bottle (mouse + touch rotate).

## Demo (no WordPress required)

Open the static preview:

```bash
cd bolly-landing
npx --yes serve .
```

Then visit the printed local URL (usually `http://localhost:3000`).

**Interactions to demo in your screen recording**
- Desktop: drag the bottle to rotate
- Mobile / DevTools device mode (include **320px** width): touch-drag rotate + scroll the page
- Confirm no horizontal scroll / overlapping layout

## WordPress + Elementor setup

### Prerequisites
- WordPress 6+
- [Elementor](https://wordpress.org/plugins/elementor/) (free is fine)
- Local host options: [Local WP](https://localwp.com/), or any shared host (Hostinger, etc.)

### Install
1. Zip and upload these folders to WordPress:
   - `wordpress/bolly-theme` → **Appearance → Themes** (or `wp-content/themes/bolly-theme`)
   - `wordpress/bolly-3d-elementor` → **Plugins → Add New → Upload** (or `wp-content/plugins/bolly-3d-elementor`)
2. Activate **Bolly Landing** theme and **Bolly 3D Landing for Elementor** plugin.
3. Activate **Elementor**.
4. Create a page named `Home`:
   - **Option A (fastest):** set template **Bolly Full Landing**, publish, set as front page under **Settings → Reading**.
   - **Option B (Elementor):** Edit with Elementor → drag **Bolly Landing Page** widget onto a full-width / Elementor Canvas page → Publish → set as front page.
5. Optional: use the **Bolly 3D Bottle** widget alone if you rebuild the hero layout section-by-section in Elementor.

### Shortcodes
```
[bolly_landing]
[bolly_3d_bottle]
```

## Project structure

```
bolly-landing/                 # Static HTML/CSS/JS preview + source of truth for UI
wordpress/
  bolly-3d-elementor/          # Elementor widgets + shortcodes + shared assets
  bolly-theme/                 # Minimal Elementor-friendly theme
```

## Requirements checklist

| Requirement | Status |
|-------------|--------|
| Match reference layout / typography / colors | Yes (`bolly` hero) |
| WordPress + Elementor | Theme + Elementor plugin/widgets |
| Interactive 3D bottle (desktop cursor) | Three.js drag rotate |
| Interactive 3D bottle (mobile touch) | Touch listeners |
| Responsive incl. 320px | CSS breakpoints |
| Clean / maintainable | Separated CSS, JS module, WP plugin |

## Submission package

1. Push this repo to GitHub and share the URL.
2. Record a **3–5 minute** screen capture:
   - Desktop scroll + bottle drag
   - Mobile (or responsive mode) scroll + touch rotate
3. Upload video to Drive / Loom / YouTube (unlisted) with view access.
4. Deadline: **16 July 2026, 6pm**.

## Notes

- The 3D bottle is procedural (WebGL / Three.js) so it stays lightweight—no large `.glb` dependency.
- Custom HTML/CSS/JS is used as allowed by the brief, integrated through Elementor widgets and shortcodes.
