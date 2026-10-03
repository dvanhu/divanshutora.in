# 📄 Research Papers & LaTeX Derivations

The research publication subsystem hosts peer-reviewed preprints, full academic manuscripts, mathematical formulas, and citation export utilities.

---

## 📚 Publications Archive (`/papers`)

The publications database ([`data/papersData.ts`](file:///c:/Users/miste/divanshutora/data/papersData.ts)) indexes original syntheses across the observatory's core research divisions:

1. **Higher-Order Photon Subrings in Kerr Spacetime** ([`/papers/black-hole-photon-rings`](file:///c:/Users/miste/divanshutora/app/papers/black-hole-photon-rings/page.tsx))
   - **Authors**: Dr. Divanshu Tora, Dr. Evelyn Vance, Dr. Marcus Thorne
   - **Journal / DOI**: *Astrophysical Journal Letters*, `10.3847/2041-8213/ad104f`
   - **Key Equations**: Kerr metric line element, null geodesic Hamilton-Jacobi equation, critical impact parameter $b_c = \sqrt{27} M$.

2. **Spectroscopic Constraints on High-Redshift Galaxies at $z > 14$ with JWST NIRSpec** ([`/papers/deep-field-early-galaxies`](file:///c:/Users/miste/divanshutora/app/papers/deep-field-early-galaxies/page.tsx))
   - **Authors**: Dr. Divanshu Tora, Dr. Sarah Lin, Dr. Liam O'Connor
   - **Journal / DOI**: *Nature Astronomy*, `10.1038/s41550-025-02103-x`
   - **Key Equations**: Lyman-break continuum drop-off, star formation rate (SFR) density $\rho_{\text{SFR}}$, dust attenuation slope $\beta$.

3. **Phosphorus Abundance Kinetics in Enceladus' Subsurface Ocean Plumes** ([`/papers/ocean-worlds-biosignatures`](file:///c:/Users/miste/divanshutora/app/papers/ocean-worlds-biosignatures/page.tsx))
   - **Authors**: Dr. Divanshu Tora, Dr. Maya Patel, Dr. Alexander Cross
   - **Journal / DOI**: *Science Advances*, `10.1126/sciadv.adf8902`
   - **Key Equations**: Orthophosphate dissolution equilibria $\text{Mg}^{2+} + \text{HPO}_4^{2-} \rightleftharpoons \text{MgHPO}_4$, pH-dependent speciation models.

---

## 📖 Interactive Preprint Reader (`PaperPreprintReader.tsx`)

- **Component**: [`components/PaperPreprintReader.tsx`](file:///c:/Users/miste/divanshutora/components/PaperPreprintReader.tsx)
- **Capabilities**:
  - **Full-Text Section Navigation**: Abstract, Introduction, Theoretical Formulation, Observational Data & Methods, Results, Discussion, and References.
  - **Mathematical Formulations**: Rendered dynamically via KaTeX ([`components/MathFormula.tsx`](file:///c:/Users/miste/divanshutora/components/MathFormula.tsx)) with inline and block LaTeX equations.
  - **Figures & Lightbox**: High-resolution observational diagrams with zoomable modal lightboxes.
  - **Citation Modal**: One-click copy for **BibTeX**, **APA 7th Edition**, **Chicago Manual of Style**, and **Harvard Referencing Format**.

---

## 🔣 LaTeX & KaTeX Integration

Mathematical typesetting is handled client- and server-side by KaTeX:

```tsx
import MathFormula from '@/components/MathFormula';

// Block equation rendering with formula explanation card
<MathFormula
  formula="ds^2 = -\left(1 - \frac{2Mr}{\rho^2}\right)dt^2 - \frac{4Mar\sin^2\theta}{\rho^2}dt\,d\phi + \frac{\rho^2}{\Delta}dr^2 + \rho^2 d\theta^2 + \left(r^2 + a^2 + \frac{2Ma^2r\sin^2\theta}{\rho^2}\right)\sin^2\theta\,d\phi^2"
  label="Equation 1: Boyer-Lindquist Line Element"
  block
/>
```
