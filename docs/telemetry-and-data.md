# 🛰️ Telemetry & Open Science Data

This document explains the real-time observational telemetry systems, space weather feeds, and open-access astronomical dataset query interfaces.

---

## ⚡ Live Telemetry Stream (`LiveTelemetryHeader.tsx`)

- **Component**: [`components/LiveTelemetryHeader.tsx`](file:///c:/Users/miste/divanshutora/components/LiveTelemetryHeader.tsx)
- **Mount Location**: Displayed at the very top of [`app/layout.tsx`](file:///c:/Users/miste/divanshutora/app/layout.tsx) across all routes.
- **Data Points Tracked**:
  1. **Solar Wind Velocity**: $412 \pm 15\text{ km/s}$ (simulated real-time L1 Lagrange point stream).
  2. **Kp Geomagnetic Index**: $2.3$ (Quiet / Stable magnetosphere).
  3. **Deep Space Network (DSN)**: Active downlink with Madrid DSS-63 ($34\text{m}$ beam, $-114\text{ dBm}$ SNR).
  4. **Parker Solar Probe Kinematics**: Current heliocentric velocity $176\text{ km/s}$, perihelion pass #21.
- **Controls**: Includes an interactive **Telemetry Settings & Refresh Modal** allowing researchers to pause telemetry feeds, adjust sampling frequencies, and toggle audio telemetry blips.

---

## 📊 Open Science Dataset Catalog (`/datasets`)

- **Page**: [`app/datasets/page.tsx`](file:///c:/Users/miste/divanshutora/app/datasets/page.tsx)
- **Data Source**: [`data/datasetsData.ts`](file:///c:/Users/miste/divanshutora/data/datasetsData.ts)
- **Supported Query Formats & Archives**:
  1. **NASA Exoplanet Archive**: ADQL / TAP queries via Caltech IPAC servers (`https://exoplanetarchive.ipac.caltech.edu/TAP/sync`).
  2. **STScI MAST (Mikulski Archive for Space Telescopes)**: JWST NIRCam, NIRSpec, and MIRI Calibrated Level 3 FITS files.
  3. **ESA Gaia DR3**: Astrometric proper motions, parallax measurements, and radial velocities for 1.8 billion stars.
  4. **GWOSC (Gravitational Wave Open Science Center)**: LIGO-Virgo-KAGRA calibrated strain time series ($4096\text{ Hz}$).
  5. **NASA Planetary Data System (PDS)**: Mars 2020 SuperCam spectra and Europa Clipper ice-penetrating radar models.

---

## 💻 Sample TAP Query Template

```sql
-- Query NASA Exoplanet Archive for confirmed habitable-zone planets
SELECT pl_name, hostname, pl_orbper, pl_rade, pl_masse, pl_eqt, sy_dist
FROM ps
WHERE pl_rade BETWEEN 0.8 AND 1.6
  AND pl_eqt BETWEEN 200 AND 320
  AND default_flag = 1
ORDER BY sy_dist ASC;
```
