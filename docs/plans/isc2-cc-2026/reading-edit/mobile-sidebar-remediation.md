# Mobile Sidebar Remediation Report — Reading Note (Edit)

**Date:** 2026-12-05
**Owner:** Agent 02 (Domain 2 owner; coordinated shared-shell bug fix)
**Scope:** Mobile navigation drawer (`<= 840px`) in `js/ui/screen-reading-edit.js` and `css/reading-edit.css`
**Independent Review Status:** **PASS** (`0` open `P0`/`P1`)

---

## 1. Reproduction & Confirmed Root Causes

Before editing any code, the mobile sidebar was reproduced in live headless Chrome (`390×844` and `320×568` with CDP touch emulation `Emulation.setTouchEmulationEnabled`) while tracing `pointerdown`, `mousedown`, `click`, `focusout`, and `#reading-layout` class mutations.

### Primary Root Cause — Premature Drawer Closure via `focusout` (`js/ui/screen-reading-edit.js`)
- Opening the mobile drawer explicitly focused `#btn-sidebar-close-mobile`.
- The sidebar listened to `focusout` with:
  ```js
  if (mobileSidebarOpen && !event.currentTarget.contains(event.relatedTarget)) closeMobileSidebar();
  ```
- Whenever a user tapped/clicked **any non-focusable element inside `#reading-sidebar`** (drawer header title, padding, row gaps, `.reading-obj-bullet`, scrollbar) — or tapped buttons/links on mobile touch browsers that blur the previously focused element with `event.relatedTarget === null` — `!sidebar.contains(null)` evaluated to `true`.
- Result: `closeMobileSidebar()` fired **mid-tap** (before `click` completed), immediately setting `sidebar.inert = true` and `pointer-events: none` and slamming the drawer shut (`testA_clickTitle: open: false`, `testB_clickPadding: open: false`, `testE_clickBullet: open: false`).

### Secondary Mobile Drawer Issues Measured
1. **Narrow `320px` Viewport Crowding:** `.reading-sidebar` used a hardcoded `width: 310px` at `@media (max-width: 840px)`, leaving only `10px` of tappable backdrop on `320px` screens.
2. **Scroll Containment & Mobile Viewport Height:** Missing `100dvh`, `overscroll-behavior: contain`, `-webkit-overflow-scrolling: touch`, `touch-action: pan-y`, and background body scroll lock allowed scroll bleed and URL-bar clipping on mobile viewports.
3. **Compact Desktop Tap Targets on Mobile:** Domain/objective chevrons (`22×22px` / `18×18px`) and compact links increased accidental taps onto surrounding non-focusable padding on touch screens.

---

## 2. Minimal Fix Applied

### `js/ui/screen-reading-edit.js`
- Guarded `focusout` so it closes the drawer **only when keyboard focus genuinely moves to a non-null element outside `#reading-sidebar`**:
  ```js
  listen(container.querySelector('#reading-sidebar'), 'focusout', event => {
    if (mobileSidebarOpen && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      closeMobileSidebar();
    }
  });
  ```
- Added `document.body?.classList.toggle('reading-mobile-sidebar-lock', drawerOpen)` inside `syncSidebarState()`, automatically cleared on drawer close, resize `> 840px`, and `disposeReader()`.
- Preserved `#reading-backdrop` click dismissal, `#btn-sidebar-close-mobile`, `Escape` key dismissal (with focus return to `#btn-toggle-sidebar`), and automatic drawer closure after topic/objective/review navigation.

### `css/reading-edit.css` (strictly scoped inside `@media (max-width: 840px)`)
- Added `body.reading-mobile-sidebar-lock { overflow: hidden; }` and `.reading-backdrop { touch-action: none; }`.
- Updated `.reading-sidebar` width to `min(310px, calc(100vw - 48px))` (ensuring `>= 48px` backdrop room on `320px` devices while keeping `310px` on `>= 365px` screens), `height: 100dvh` (`100vh` fallback), `overscroll-behavior: contain`, `-webkit-overflow-scrolling: touch`, `touch-action: pan-y`, and safe-area bottom padding.
- Increased mobile hit targets (`36×36px` close button, `32×32px` chevrons, comfortable vertical link padding) without altering desktop (`> 840px`) sidebar dimensions or collapse behavior.

---

## 3. Chrome Verification Evidence

Verified across **6 mobile/tablet viewports** (`320×568`, `375×667`, `390×844`, `430×932`, `520×800`, `768×1024`) with Chrome CDP touch emulation + desktop transition (`1440×900`):

| Viewport | Drawer Width / Backdrop Room | Title / Padding / Bullet Tap Stays Open | Domain & Obj Chevrons | Sidebar Scroll | Review Nav & Auto-Close | Backdrop Dismiss | Horizontal Overflow |
|---|---|---|---|---|---|---|---|
| `320×568` | `272px` / `48.8px` | PASS | PASS | PASS (`260px`) | PASS (`activeCount: 1`) | PASS | `0px` |
| `375×667` | `310px` / `65.0px` | PASS | PASS | PASS (`260px`) | PASS (`activeCount: 1`) | PASS | `0px` |
| `390×844` | `310px` / `80.1px` | PASS | PASS | PASS (`260px`) | PASS (`activeCount: 1`) | PASS | `0px` |
| `430×932` | `310px` / `120.1px` | PASS | PASS | PASS (`260px`) | PASS (`activeCount: 1`) | PASS | `0px` |
| `520×800` | `310px` / `210.1px` | PASS | PASS | PASS (`260px`) | PASS (`activeCount: 1`) | PASS | `0px` |
| `768×1024` | `310px` / `458.1px` | PASS | PASS | PASS (`260px`) | PASS (`activeCount: 1`) | PASS | `0px` |

- **Keyboard & Resize:** `Escape` closes drawer and returns focus to `#btn-toggle-sidebar`; resizing an open mobile drawer to `1440×900` clears `.mobile-sidebar-open` and `.reading-mobile-sidebar-lock` and restores `position: sticky` desktop sidebar with `inert: false`.
- **Visual Captures:**
  - Before: `artifacts/reading-edit/domain-2/summary-review/before/mobile-390-sidebar-open.png`
  - After: `artifacts/reading-edit/domain-2/summary-review/mobile-after/mobile-390x844-sidebar-open-light.png`, `mobile-390x844-sidebar-open-dark.png`, `mobile-320x568-sidebar-open-dark.png`.

### Honest Verification Scope Disclosure
- Mobile verification used headless Chrome DevTools device metrics and touch emulation (`Emulation.setDeviceMetricsOverride` + `Emulation.setTouchEmulationEnabled`), not physical iOS/Android phone hardware.
- Production `dist/` rebuild is deferred until concurrent multi-agent work is consolidated.
