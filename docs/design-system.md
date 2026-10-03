# 🎨 Design System & Light Mode Specification

The Center for Deep Space Research Platform enforces a **strict, pristine Light-First** academic design system. This document specifies the color tokens, typography scales, card ergonomics, and glassmorphism standards.

---

## 🏛️ Color Palette & Tokens

| Token | Hex Value | Tailwind Class | Semantic Usage |
| :--- | :--- | :--- | :--- |
| **Canvas Background** | `#f8fafc` | `bg-slate-50` | Global page background, observatory chart background |
| **Card / Surface** | `#ffffff` | `bg-white` | Content containers, paper readers, inspector cards |
| **Card Surface Muted** | `#f1f5f9` | `bg-slate-100` | Code blocks, parameter controls, table headers |
| **Primary Accent** | `#A51C30` | `bg-[#A51C30]` / `text-[#A51C30]` | Harvard Crimson — CTA buttons, badges, key active highlights |
| **Primary Accent Hover** | `#821424` | `hover:bg-[#821424]` | Button hover states, active tab backgrounds |
| **Secondary Accent** | `#0284c7` | `text-sky-600` / `bg-sky-50` | Observational telemetry, live indicators, data links |
| **Primary Typography** | `#0f172a` | `text-slate-900` | Headings, paper titles, formula results, high-contrast labels |
| **Body Typography** | `#334155` | `text-slate-700` | Research abstracts, mission body copy, descriptions |
| **Muted Typography** | `#64748b` | `text-slate-500` | Metadata timestamps, author affiliations, captions |
| **Border Primary** | `#e2e8f0` | `border-slate-200` | Card borders, table dividers, header separators |
| **Border Subtle** | `#f1f5f9` | `border-slate-100` | Secondary component dividers, list borders |

---

## 🔤 Typography & Hierarchy

The application leverages system-optimized sans-serif fonts (`Inter`, system UI font stack) coupled with tabular monospace fonts for numerical telemetry and FITS data.

- **Display Title (H1)**: `text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900`
- **Section Heading (H2)**: `text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`
- **Card Heading (H3)**: `text-lg sm:text-xl font-bold text-slate-900`
- **Academic Body**: `text-sm sm:text-base leading-relaxed text-slate-700`
- **Telemetry / Monospace**: `font-mono text-xs sm:text-sm font-semibold tracking-wide`

---

## 🪟 Frosted Glassmorphism Tokens

To achieve modern depth without sacrificing high contrast:

```css
/* Light Frosted Glass Panel */
.glass-panel {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(226, 232, 240, 0.8);
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.03);
}

/* Light Cosmic Matrix Grid */
.cosmic-grid {
  background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
  background-size: 24px 24px;
}
```

---

## 📱 Responsive Ergonomics & Touch Targets

- **Desktop (>= 1024px)**: Top sticky navbar with categorized mega-dropdowns (`Missions`, `Research`, `Interactive`, `Papers`, `Data & API`).
- **Tablet (768px - 1023px)**: Fluid 2-column grids with collapsible filter panels and expanded chart views.
- **Mobile (< 768px)**:
  - Top header with instant ⌘K search and slide-out full drawer.
  - Floating bottom thumb-dock (`bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg`) offering 1-tap thumb access to Home, Research, Missions, Interactive, and Papers.
  - Minimum touch target size: 44px × 44px across all buttons, dropdown triggers, and interactive canvas zoom tools.
