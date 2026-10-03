"use client";

import React, { useState } from "react";
import MathFormula from "./MathFormula";
import { Calculator, Sparkles, Orbit, Globe2, CircleDot, Info, Check, RefreshCw } from "lucide-react";

export default function AstrophysicsCalculators() {
  const [activeTab, setActiveTab] = useState<"transit" | "cosmology" | "blackhole">("transit");

  // 1. Exoplanet Transit State
  const [planetRadiusEarth, setPlanetRadiusEarth] = useState<number>(1.2); // R_earth
  const [starRadiusSun, setStarRadiusSun] = useState<number>(1.0); // R_sun
  const [eqTemp, setEqTemp] = useState<number>(285); // Kelvin
  const [planetMassEarth, setPlanetMassEarth] = useState<number>(1.8); // M_earth
  const [meanMolWeight, setMeanMolWeight] = useState<number>(28.0); // N2/CO2 atmosphere ~ 28 amu

  // Constants
  const R_EARTH_KM = 6371;
  const R_SUN_KM = 696340;
  const M_EARTH_KG = 5.972e24;
  const G = 6.6743e-11;
  const KB = 1.380649e-23;
  const AMU = 1.660539e-27;

  // Transit calculations
  const rPlanetKm = planetRadiusEarth * R_EARTH_KM;
  const rStarKm = starRadiusSun * R_SUN_KM;
  const transitDepthFraction = Math.pow(rPlanetKm / rStarKm, 2);
  const transitDepthPpm = transitDepthFraction * 1e6;
  const transitDepthPercent = transitDepthFraction * 100;

  // Surface gravity g = G*M / R^2
  const mPlanetKg = planetMassEarth * M_EARTH_KG;
  const rPlanetM = rPlanetKm * 1000;
  const surfaceGravity = (G * mPlanetKg) / Math.pow(rPlanetM, 2); // m/s^2

  // Atmospheric scale height H = k_B * T / (mu * g)
  const muKg = meanMolWeight * AMU;
  const scaleHeightMeters = (KB * eqTemp) / (muKg * surfaceGravity);
  const scaleHeightKm = scaleHeightMeters / 1000;

  // Transmission spectroscopy 5-scale-height signature amplitude
  const signalDelta = (2 * rPlanetKm * (5 * scaleHeightKm)) / Math.pow(rStarKm, 2) * 1e6;

  // 2. Cosmology State
  const [redshiftZ, setRedshiftZ] = useState<number>(2.5);
  const H0 = 67.4; // km/s/Mpc
  const OmegaM = 0.315;
  const OmegaLambda = 0.685;

  const computeLookback = (z: number) => {
    const steps = 1000;
    const dz = z / steps;
    let sum = 0;
    for (let i = 0; i < steps; i++) {
      const zi = (i + 0.5) * dz;
      const E = Math.sqrt(OmegaM * Math.pow(1 + zi, 3) + OmegaLambda);
      sum += (1 / ((1 + zi) * E)) * dz;
    }
    const H0_Gyr = H0 * 0.0010227;
    const lookbackGyr = sum / H0_Gyr;
    const totalAge = 13.787;
    const ageAtZ = Math.max(0.01, totalAge - lookbackGyr);
    const comovingDistGly = lookbackGyr * 3.26;
    return { lookbackGyr, ageAtZ, comovingDistGly };
  };

  const cosmoResults = computeLookback(redshiftZ);

  // 3. Black Hole State
  const [bhMassSolar, setBhMassSolar] = useState<number>(4.154e6); // Sgr A* default
  const [spinParameter, setSpinParameter] = useState<number>(0.94); // dimensionless spin a*

  // Schwarzschild radius: 2.953 km per solar mass
  const rSchwarzschildKm = 2.95325 * bhMassSolar;
  // Kerr event horizon r_+ = (r_s / 2) * (1 + sqrt(1 - a^2))
  const rKerrHorizonKm = (rSchwarzschildKm / 2) * (1 + Math.sqrt(Math.max(0, 1 - Math.pow(spinParameter, 2))));
  // Prograde ISCO for Kerr metric (approx)
  const z1 = 1 + Math.pow(1 - spinParameter * spinParameter, 1 / 3) * (Math.pow(1 + spinParameter, 1 / 3) + Math.pow(1 - spinParameter, 1 / 3));
  const z2 = Math.sqrt(3 * spinParameter * spinParameter + z1 * z1);
  const rIscoUnits = 3 + z2 - Math.sqrt((3 - z1) * (3 + z1 + 2 * z2));
  const rIscoKm = (rSchwarzschildKm / 2) * rIscoUnits;
  const hawkingTempK = 6.169e-8 / bhMassSolar;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-lg p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase mb-2">
            Astrophysics Computational Engine
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Scientific Observational Calculators
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Standard cosmological expansion, exoplanet transmission spectroscopy, and Kerr spacetime solvers.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100 rounded-2xl">
          <button
            onClick={() => setActiveTab("transit")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-2 ${
              activeTab === "transit"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Globe2 className="w-4 h-4 text-[#A51C30]" />
            <span>Transit &amp; Scale Height</span>
          </button>
          <button
            onClick={() => setActiveTab("cosmology")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-2 ${
              activeTab === "cosmology"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#A51C30]" />
            <span>Cosmological Redshift</span>
          </button>
          <button
            onClick={() => setActiveTab("blackhole")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-2 ${
              activeTab === "blackhole"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <CircleDot className="w-4 h-4 text-[#A51C30]" />
            <span>Kerr Black Hole Spacetime</span>
          </button>
        </div>
      </div>

      {/* CALCULATOR 1: EXOPLANET TRANSIT */}
      {activeTab === "transit" && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-6 space-y-5 bg-slate-50/70 p-5 sm:p-6 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider font-mono">
              Planetary &amp; Stellar Parameters
            </h3>

            {/* Slider 1: Planet Radius */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-700">Planet Radius (R_Earth)</span>
                <span className="font-mono text-[#A51C30] font-bold">{planetRadiusEarth.toFixed(2)} R⊕ ({rPlanetKm.toLocaleString(undefined, { maximumFractionDigits: 0 })} km)</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="15.0"
                step="0.05"
                value={planetRadiusEarth}
                onChange={(e) => setPlanetRadiusEarth(parseFloat(e.target.value))}
                className="w-full accent-[#A51C30] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>0.5 R⊕ (Mars)</span>
                <span>1.0 R⊕ (Earth)</span>
                <span>3.8 R⊕ (Neptune)</span>
                <span>11.2 R⊕ (Jupiter)</span>
              </div>
            </div>

            {/* Slider 2: Star Radius */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-700">Host Star Radius (R_Sun)</span>
                <span className="font-mono text-[#A51C30] font-bold">{starRadiusSun.toFixed(2)} R☉</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="3.0"
                step="0.05"
                value={starRadiusSun}
                onChange={(e) => setStarRadiusSun(parseFloat(e.target.value))}
                className="w-full accent-[#A51C30] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>0.15 R☉ (M-dwarf / TRAPPIST-1)</span>
                <span>1.0 R☉ (Solar-type G)</span>
                <span>2.5 R☉ (Subgiant)</span>
              </div>
            </div>

            {/* Slider 3: Equilibrium Temperature */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-700">Equilibrium Temperature (T_eq)</span>
                <span className="font-mono text-[#A51C30] font-bold">{eqTemp} K ({(eqTemp - 273.15).toFixed(1)} °C)</span>
              </div>
              <input
                type="range"
                min="100"
                max="2500"
                step="10"
                value={eqTemp}
                onChange={(e) => setEqTemp(parseInt(e.target.value))}
                className="w-full accent-[#A51C30] cursor-pointer"
              />
            </div>

            {/* Planet Mass */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-700">Planet Mass (M_Earth)</span>
                <span className="font-mono text-[#A51C30] font-bold">{planetMassEarth.toFixed(2)} M⊕</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="500"
                step="0.5"
                value={planetMassEarth}
                onChange={(e) => setPlanetMassEarth(parseFloat(e.target.value))}
                className="w-full accent-[#A51C30] cursor-pointer"
              />
            </div>

            {/* Preset Buttons */}
            <div className="pt-2">
              <span className="text-xs font-semibold text-slate-500 block mb-2">Target Presets:</span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setPlanetRadiusEarth(1.0);
                    setStarRadiusSun(1.0);
                    setEqTemp(255);
                    setPlanetMassEarth(1.0);
                    setMeanMolWeight(28.9);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium hover:border-[#A51C30] hover:text-[#A51C30] transition"
                >
                  Earth / Sun
                </button>
                <button
                  onClick={() => {
                    setPlanetRadiusEarth(1.12);
                    setStarRadiusSun(0.12);
                    setEqTemp(256);
                    setPlanetMassEarth(1.37);
                    setMeanMolWeight(28.0);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium hover:border-[#A51C30] hover:text-[#A51C30] transition"
                >
                  TRAPPIST-1e
                </button>
                <button
                  onClick={() => {
                    setPlanetRadiusEarth(2.61);
                    setStarRadiusSun(0.41);
                    setEqTemp(255);
                    setPlanetMassEarth(8.63);
                    setMeanMolWeight(2.3);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium hover:border-[#A51C30] hover:text-[#A51C30] transition"
                >
                  K2-18b (Hycean)
                </button>
                <button
                  onClick={() => {
                    setPlanetRadiusEarth(14.2);
                    setStarRadiusSun(0.93);
                    setEqTemp(1166);
                    setPlanetMassEarth(89.0);
                    setMeanMolWeight(2.3);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium hover:border-[#A51C30] hover:text-[#A51C30] transition"
                >
                  WASP-39b (Hot Saturn)
                </button>
              </div>
            </div>
          </div>

          {/* Results & Math Outputs */}
          <div className="lg:col-span-6 space-y-5">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 text-slate-900 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#A51C30] uppercase">
                  Calculated Observables
                </span>
                <span className="text-[11px] font-mono text-slate-500 font-medium">JWST / Roman Precision</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-xs text-slate-600 font-medium">
                    Transit Depth (<MathFormula math="\delta" />)
                  </div>
                  <div className="text-2xl font-black font-mono text-[#A51C30] mt-1">
                    {transitDepthPpm > 10000
                      ? `${transitDepthPercent.toFixed(3)} %`
                      : `${transitDepthPpm.toFixed(1)} ppm`}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                    {transitDepthPpm.toFixed(1)} parts-per-million
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-xs text-slate-600 font-medium">
                    Scale Height (<MathFormula math="H" />)
                  </div>
                  <div className="text-2xl font-black font-mono text-sky-700 mt-1">
                    {scaleHeightKm.toFixed(1)} km
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                    g = {surfaceGravity.toFixed(2)} m/s²
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 col-span-2">
                  <div className="text-xs text-slate-600 font-medium">
                    5-Scale-Height Atmosphere Feature (<MathFormula math="\Delta \delta" />)
                  </div>
                  <div className="text-2xl font-black font-mono text-amber-700 mt-1">
                    {signalDelta.toFixed(1)} ppm
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    {signalDelta >= 25 ? (
                      <span className="text-emerald-700 font-semibold">✓ Readily detectable by JWST NIRSpec (S/N &gt; 5)</span>
                    ) : (
                      <span className="text-amber-700 font-semibold">⚠ Challenging detection; requires &gt; 10 stacked transits</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Formula reference */}
              <div className="pt-2 border-t border-slate-200">
                <div className="text-[11px] font-mono text-slate-500 mb-1">Theoretical Formulation:</div>
                <MathFormula
                  math="\delta = \left(\frac{R_p}{R_*}\right)^2, \quad H = \frac{k_B T_{\text{eq}}}{\mu g}, \quad \Delta \delta \approx \frac{10 R_p H}{R_*^2}"
                  block
                  allowCopy
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CALCULATOR 2: COSMOLOGY */}
      {activeTab === "cosmology" && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5 bg-slate-50/70 p-5 sm:p-6 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider font-mono">
              Cosmological Redshift Input (z)
            </h3>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-700">Spectroscopic Redshift (z)</span>
                <span className="font-mono text-[#A51C30] font-bold text-base">z = {redshiftZ.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.01"
                max="20.0"
                step="0.05"
                value={redshiftZ}
                onChange={(e) => setRedshiftZ(parseFloat(e.target.value))}
                className="w-full accent-[#A51C30] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>z=0 (Today)</span>
                <span>z=2 (Cosmic Noon)</span>
                <span>z=6 (Reionization)</span>
                <span>z=14.3 (JADES-GS-z14)</span>
                <span>z=20</span>
              </div>
            </div>

            <div className="pt-3">
              <span className="text-xs font-semibold text-slate-500 block mb-2">Milestone Horizons:</span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setRedshiftZ(0.1)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium hover:border-[#A51C30] hover:text-[#A51C30] transition"
                >
                  Nearby Universe (z = 0.1)
                </button>
                <button
                  onClick={() => setRedshiftZ(2.15)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium hover:border-[#A51C30] hover:text-[#A51C30] transition"
                >
                  Peak Starburst (z = 2.15)
                </button>
                <button
                  onClick={() => setRedshiftZ(6.5)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium hover:border-[#A51C30] hover:text-[#A51C30] transition"
                >
                  End Reionization (z = 6.5)
                </button>
                <button
                  onClick={() => setRedshiftZ(14.32)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium hover:border-[#A51C30] hover:text-[#A51C30] transition"
                >
                  JADES-GS-z14-0 (z = 14.32)
                </button>
              </div>
            </div>

            <div className="text-xs text-slate-500 bg-white p-3.5 rounded-xl border border-slate-200 leading-relaxed font-mono">
              <MathFormula
                math="H_0 = 67.4\,\text{km/s/Mpc}, \quad \Omega_m = 0.315, \quad \Omega_\Lambda = 0.685"
                block
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 text-slate-900 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#A51C30] uppercase">
                  Relativistic Cosmic Chronology
                </span>
                <span className="text-[11px] font-mono text-slate-500 font-medium">Lambda-CDM Metric</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-xs text-slate-600 font-medium">Lookback Time</div>
                  <div className="text-2xl font-black font-mono text-[#A51C30] mt-1">
                    {cosmoResults.lookbackGyr.toFixed(3)} Gyr
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                    Billion years in the past
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-xs text-slate-600 font-medium">Cosmic Age at Emission</div>
                  <div className="text-2xl font-black font-mono text-sky-700 mt-1">
                    {cosmoResults.ageAtZ < 1
                      ? `${(cosmoResults.ageAtZ * 1000).toFixed(0)} Myr`
                      : `${cosmoResults.ageAtZ.toFixed(2)} Gyr`}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                    Post-Big Bang Era
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-xs text-slate-600 font-medium">Cosmic Scale Factor (a)</div>
                  <div className="text-2xl font-black font-mono text-amber-700 mt-1">
                    {(1 / (1 + redshiftZ)).toFixed(4)}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                    a(t) = 1 / (1 + z)
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-xs text-slate-600 font-medium">Wavelength Shift Factor</div>
                  <div className="text-2xl font-black font-mono text-emerald-700 mt-1">
                    {(1 + redshiftZ).toFixed(2)}×
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                    observed = (1 + z) rest
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CALCULATOR 3: BLACK HOLE SPHERES */}
      {activeTab === "blackhole" && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5 bg-slate-50/70 p-5 sm:p-6 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider font-mono">
              Black Hole Mass &amp; Dimensionless Spin
            </h3>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-700">Mass (M_Sun)</span>
                <span className="font-mono text-[#A51C30] font-bold">
                  {bhMassSolar > 1e6
                    ? `${(bhMassSolar / 1e6).toFixed(3)} Million M☉`
                    : `${bhMassSolar.toLocaleString()} M☉`}
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="7000000000"
                step="10000"
                value={bhMassSolar}
                onChange={(e) => setBhMassSolar(parseFloat(e.target.value))}
                className="w-full accent-[#A51C30] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-700">Dimensionless Spin Parameter (a*)</span>
                <span className="font-mono text-[#A51C30] font-bold">{spinParameter.toFixed(3)}</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="0.998"
                step="0.005"
                value={spinParameter}
                onChange={(e) => setSpinParameter(parseFloat(e.target.value))}
                className="w-full accent-[#A51C30] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>0.0 (Schwarzschild / Static)</span>
                <span>0.998 (Thorne Maximum Spin)</span>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-xs font-semibold text-slate-500 block mb-2">Canonical Targets:</span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setBhMassSolar(10.0);
                    setSpinParameter(0.0);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium hover:border-[#A51C30] hover:text-[#A51C30] transition"
                >
                  Cygnus X-1 (10 M☉)
                </button>
                <button
                  onClick={() => {
                    setBhMassSolar(4.154e6);
                    setSpinParameter(0.90);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium hover:border-[#A51C30] hover:text-[#A51C30] transition"
                >
                  Sagittarius A* (4.15M M☉)
                </button>
                <button
                  onClick={() => {
                    setBhMassSolar(6.5e9);
                    setSpinParameter(0.94);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium hover:border-[#A51C30] hover:text-[#A51C30] transition"
                >
                  Messier 87* (6.5B M☉)
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 text-slate-900 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#A51C30] uppercase">
                  Spacetime Geometry
                </span>
                <span className="text-[11px] font-mono text-slate-500 font-medium">General Relativity</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-xs text-slate-600 font-medium">
                    Event Horizon Radius (<MathFormula math="r_+" />)
                  </div>
                  <div className="text-2xl font-black font-mono text-[#A51C30] mt-1">
                    {rKerrHorizonKm > 1e6
                      ? `${(rKerrHorizonKm / 1e6).toFixed(2)}M km`
                      : `${rKerrHorizonKm.toLocaleString(undefined, { maximumFractionDigits: 0 })} km`}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                    r_+ = GM/c² (1 + √(1 - a*²))
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-xs text-slate-600 font-medium">
                    Innermost Stable Orbit (<MathFormula math="r_{\text{ISCO}}" />)
                  </div>
                  <div className="text-2xl font-black font-mono text-sky-700 mt-1">
                    {rIscoKm > 1e6
                      ? `${(rIscoKm / 1e6).toFixed(2)}M km`
                      : `${rIscoKm.toLocaleString(undefined, { maximumFractionDigits: 0 })} km`}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                    Accretion Disk Inner Edge
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 col-span-2">
                  <div className="text-xs text-slate-600 font-medium">
                    Hawking Radiation Temperature (<MathFormula math="T_H" />)
                  </div>
                  <div className="text-2xl font-black font-mono text-amber-700 mt-1">
                    {hawkingTempK.toExponential(3)} Kelvin
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Astrophysical black holes absorb CMB photons (2.73 K) faster than they radiate.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
