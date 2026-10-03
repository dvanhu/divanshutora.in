# 🚢 Deployment & Maintenance Guide

This document provides instructions for compiling, testing, auditing, and deploying the Center for Deep Space Research Platform.

---

## 🛠️ Local Development & Build Verification

### 1. Development Mode
Run the Next.js development server with Turbopack for instant Fast Refresh:
```bash
npm run dev
```
Navigate to `http://localhost:3000`.

### 2. Static Build Verification
To ensure all 47 routes compile cleanly without any TypeScript errors, missing modules, or hydration mismatches:
```bash
npm run build
```
Expected output:
```text
✓ Compiled successfully in ~3.0s
  Running TypeScript ...
✓ Generating static pages using 15 workers (47/47) in ~2.2s
○ (Static) prerendered as static content
```

### 3. Static Server Preview
To test the pre-rendered production bundle locally before deployment:
```bash
npm run start
```

---

## ☁️ Deployment onto Vercel

The application is fully compatible with [Vercel](https://vercel.com/):

### Option A: Automatic Git Integration (Recommended)
1. Push your changes to the `main` branch:
   ```bash
   git add .
   git commit -m "feat: your descriptive commit message"
   git push origin main
   ```
2. Vercel will automatically detect the push, execute `npm run build`, and deploy the pre-rendered static edge assets worldwide.

### Option B: Vercel CLI
```bash
# Install Vercel CLI if not present
npm install -g vercel

# Deploy directly from terminal
vercel --prod
```

---

## 🧪 Code Quality & Contributing Standards

1. **Strict TypeScript Typing**: No `any` types in computational functions. Define typed interfaces for all telemetry packets, paper metadata, and celestial coordinates.
2. **Light Mode Consistency**: Never introduce dark background containers (`bg-slate-950`, `bg-black`) or dark utility classes (`dark:`) into component trees. Keep all cards, modals, and tooltips using the designated light tokens (`#f8fafc`, `#ffffff`, `#e2e8f0`).
3. **Canvas Performance**: Always cancel `requestAnimationFrame` loops in `useEffect` cleanup return functions to avoid GPU memory leaks when navigating between interactive modules.
4. **Accessible Navigation**: Ensure all new interactive controls or calculators are registered in [`components/SearchModal.tsx`](file:///c:/Users/miste/divanshutora/components/SearchModal.tsx) so users can instantly find them via the global `⌘K` command palette.
