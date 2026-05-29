# DailyFit PWA — CLAUDE.md

## Project
DailyFit is a mobile-first Progressive Web App for daily fitness tracking.
Single-file architecture: everything lives in `index.html`.

---

## Stack
- HTML + CSS + JavaScript only — no frameworks, no build tools, no npm
- One file: `index.html` contains all screens, styles, and logic
- `manifest.json` + `sw.js` for PWA install support
- Icons in `icons/`

---

## Storage
- **localStorage only** — no backend, no external database
- Key namespace: `df_` prefix on all keys
- Profile stored under `df_profile`
- Daily data stored under `df_today_YYYY-MM-DD` (auto-resets each day)

---

## Units
- Weight: **lbs** (pounds)
- Height: **ft / in** (feet and inches)
- Water: glasses (8 oz each)
- Steps: integer count

---

## Colors
| Name       | Hex       | Usage                          |
|------------|-----------|--------------------------------|
| Background | `#F2EFEA` | Page bg, card bg               |
| Yellow     | `#FCF153` | Primary accent, active states  |
| Red        | `#FC0000` | Protein bar, alerts, gym no    |
| Black      | `#000000` | Text, borders, buttons         |

---

## Fonts (Google Fonts)
- **Bebas Neue** — all headings, large numbers, nav labels
- **DM Sans** — all body text, inputs, chips, sub-labels

---

## Goals
| Goal       | Calorie Adjustment  | Protein Target          |
|------------|---------------------|-------------------------|
| Cut        | TDEE − 500 kcal     | 1 g per lb bodyweight   |
| Lean Bulk  | TDEE + 250 kcal     | 1 g per lb bodyweight   |
| Maintain   | TDEE ± 0            | 0.8 g per lb bodyweight |

Calorie formula: Mifflin-St Jeor BMR × 1.55 activity multiplier.

---

## Day Types
| Type        | Slug        |
|-------------|-------------|
| Work + Gym  | work-gym    |
| Work Only   | work-only   |
| Gym Only    | gym-only    |
| Rest        | rest        |
| Recovery    | recovery    |

---

## Screens (all inside index.html, shown/hidden via JS)
| ID                | Purpose                         | Status  |
|-------------------|---------------------------------|---------|
| screen-onboarding | First-run profile setup         | Built   |
| screen-home       | Daily dashboard + tracker cards | Built   |
| screen-log        | Food + activity logging         | Phase 5 |
| screen-progress   | Daily summary + recovery score  | Built   |
| screen-profile    | Profile, settings, weight trend | Built   |

---

## Rules — Always Follow
1. **Never** use React, Vue, Angular, or any npm framework
2. **Never** add a backend or external database
3. **Comment every section** clearly — use block comments like `/* === SECTION === */`
4. **Ask before deleting** any existing code
5. **Keep all screens** inside one `index.html`
6. **Test localStorage** save/load works after every change
