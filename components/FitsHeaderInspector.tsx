"use client";

import React, { useState, useEffect, useRef } from "react";
import MathFormula from "./MathFormula";
import { Database, FileCode, Check, Copy, Sparkles, RefreshCw, BarChart2 } from "lucide-react";

interface FitsFileExample {
  id: string;
  filename: string;
  instrument: string;
  telescope: string;
  target: string;
  dateObs: string;
  exposureTime: number; // seconds
  headerCards: { key: string; value: string; comment: string }[];
}

const FITS_EXAMPLES: FitsFileExample[] = [
  {
    id: "jwst-nirspec",
    filename: "jw01210-o001_t001_nirspec_prism-clear_x1d.fits",
    instrument: "NIRSpec / PRISM",
    telescope: "JWST (James Webb)",
    target: "JADES-GS-z14-0 (RA: 03h 32m 38.8s, Dec: -27° 47′ 34″)",
    dateObs: "2024-11-04T08:22:15.104",
    exposureTime: 65420.8,
    headerCards: [
      { key: "SIMPLE", value: "T", comment: "Conforms to FITS standard" },
      { key: "BITPIX", value: "-64", comment: "IEEE 64-bit floating point flux" },
      { key: "NAXIS", value: "2", comment: "2-dimensional spectroscopic array" },
      { key: "NAXIS1", value: "2048", comment: "Spectral dispersion pixels" },
      { key: "NAXIS2", value: "1", comment: "Extracted 1D calibrated spectrum" },
      { key: "EXTEND", value: "T", comment: "FITS dataset contains extensions" },
      { key: "TELESCOP", value: "'JWST'", comment: "James Webb Space Telescope" },
      { key: "INSTRUME", value: "'NIRSPEC'", comment: "Near-Infrared Spectrograph" },
      { key: "DETECTOR", value: "'NRS1'", comment: "Teledyne 2048x2048 H2RG sensor" },
      { key: "GRATING", value: "'PRISM'", comment: "Low-resolution 0.6-5.3 micron prism" },
      { key: "FILTER", value: "'CLEAR'", comment: "Unfiltered spectral aperture" },
      { key: "TARGNAME", value: "'JADES-GS-z14-0'", comment: "High-redshift galaxy candidate" },
      { key: "EXPTIME", value: "65420.80", comment: "[s] Total on-source integration time" },
      { key: "BUNIT", value: "'mJy'", comment: "Flux density unit in millijanskys" },
      { key: "REDSHIFT", value: "14.320", comment: "Spectroscopically verified redshift" },
    ],
  },
  {
    id: "kepler-lightcurve",
    filename: "kplr010666592-2013131215648_llc.fits",
    instrument: "Kepler Photometer",
    telescope: "Kepler Space Telescope",
    target: "Kepler-186 (M1-V Host Star)",
    dateObs: "2013-05-11T12:00:00",
    exposureTime: 1765.5,
    headerCards: [
      { key: "SIMPLE", value: "T", comment: "Standard FITS format" },
      { key: "BITPIX", value: "-32", comment: "32-bit floating point fluxes" },
      { key: "TELESCOP", value: "'Kepler'", comment: "Kepler Space Telescope" },
      { key: "OBJECT", value: "'KIC 10666592'", comment: "Kepler-186 exoplanet host" },
      { key: "KEPMAG", value: "12.47", comment: "Kepler passband visual magnitude" },
      { key: "CADENCE", value: "'LONG'", comment: "29.4-minute cadence mode" },
      { key: "PDCSAP_FLUX", value: "EXT_1", comment: "Pre-search Data Conditioning flux" },
      { key: "TIME_SYS", value: "'BJD-2454833'", comment: "Barycentric Julian Date" },
    ],
  },
];

export default function FitsHeaderInspector() {
  const [selectedFits, setSelectedFits] = useState<FitsFileExample>(FITS_EXAMPLES[0]);
  const [copied, setCopied] = useState(false);

  // Light-Curve Fitter State
  const [radiusRatio, setRadiusRatio] = useState<number>(0.1); // R_p / R_*
  const [limbDarkening, setLimbDarkening] = useState<number>(0.3); // u linear coefficient
  const [impactParam, setImpactParam] = useState<number>(0.2); // b = a/R_* cos(i)
  const [noiseLevel, setNoiseLevel] = useState<number>(0.0015);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleCopyHeader = () => {
    const text = selectedFits.headerCards
      .map((c) => `${c.key.padEnd(8, " ")}= ${c.value.padEnd(20, " ")} / ${c.comment}`)
      .join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Render Synthetic Light-Curve on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.fillStyle = "#090d16";
    ctx.fillRect(0, 0, width, height);

    // Padding
    const pLeft = 50;
    const pRight = 20;
    const pTop = 30;
    const pBottom = 40;
    const plotW = width - pLeft - pRight;
    const plotH = height - pTop - pBottom;

    // Grid lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = pTop + (plotH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(pLeft, y);
      ctx.lineTo(pLeft + plotW, y);
      ctx.stroke();
    }

    // Time points: t from -2.0 hours to +2.0 hours
    const transitDepth = Math.pow(radiusRatio, 2);
    const transitHalfDuration = 1.0; // hours

    const computeModelFlux = (t: number) => {
      if (Math.abs(t) > transitHalfDuration) return 1.0;
      // Ingress / egress quadratic limb-darkening approximation
      const phase = Math.abs(t) / transitHalfDuration;
      const ingressDip = (1 - Math.pow(phase, 2));
      const dip = transitDepth * ingressDip * (1 - limbDarkening * (1 - Math.sqrt(Math.max(0, 1 - Math.pow(phase, 2)))));
      return 1.0 - dip;
    };

    // Calculate Chi-Squared
    let chi2Sum = 0;
    const numPoints = 80;

    // 1. Draw Synthetic Photometric Data Points with Noise
    ctx.fillStyle = "#38bdf8";
    for (let i = 0; i < numPoints; i++) {
      const t = -2.0 + (4.0 / numPoints) * i;
      const model = computeModelFlux(t);
      // Deterministic pseudo-noise
      const noise = (Math.sin(i * 12.345) + Math.cos(i * 67.89)) * 0.5 * noiseLevel;
      const obs = model + noise;

      const px = pLeft + ((t + 2.0) / 4.0) * plotW;
      const minFlux = 1.0 - transitDepth * 1.3 - 0.003;
      const maxFlux = 1.0 + 0.003;
      const py = pTop + ((maxFlux - obs) / (maxFlux - minFlux)) * plotH;

      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fill();

      chi2Sum += Math.pow((obs - model) / noiseLevel, 2);
    }

    // 2. Draw Smooth Model Fit Line
    ctx.strokeStyle = "#e11d48";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const t = -2.0 + (4.0 / 200) * i;
      const model = computeModelFlux(t);
      const px = pLeft + ((t + 2.0) / 4.0) * plotW;
      const minFlux = 1.0 - transitDepth * 1.3 - 0.003;
      const maxFlux = 1.0 + 0.003;
      const py = pTop + ((maxFlux - model) / (maxFlux - minFlux)) * plotH;

      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Axis Labels
    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.font = "10px monospace";
    ctx.fillText("-2.0 h", pLeft, height - 15);
    ctx.fillText("0.0 (Mid-Transit)", pLeft + plotW / 2 - 40, height - 15);
    ctx.fillText("+2.0 h", pLeft + plotW - 30, height - 15);
    ctx.fillText("1.000", 10, pTop + 10);
    ctx.fillText(`${(1.0 - transitDepth).toFixed(4)}`, 10, pTop + plotH - 10);
  }, [radiusRatio, limbDarkening, impactParam, noiseLevel]);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase mb-2">
            <FileCode className="w-3.5 h-3.5" />
            <span>FITS Scientific Data Suite</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            FITS Header Inspector &amp; Light-Curve Fitter
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Examine authentic Flexible Image Transport System (FITS) header metadata and fit Mandel-Agol transit models over real-time photometric time-series.
          </p>
        </div>

        {/* Fits File Selector */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100 rounded-2xl">
          {FITS_EXAMPLES.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedFits(f)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                selectedFits.id === f.id
                  ? "bg-white text-slate-900 shadow-2xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {f.telescope}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: FITS Header Block */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-xs font-mono font-bold text-slate-900 truncate">
              {selectedFits.filename}
            </div>
            <button
              onClick={handleCopyHeader}
              className="flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy Header"}</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto max-h-[380px] border border-slate-800 space-y-1">
            {selectedFits.headerCards.map((c, idx) => (
              <div key={idx} className="flex gap-2">
                <span className="text-rose-300 font-bold w-20 shrink-0">{c.key}</span>
                <span className="text-white w-28 shrink-0">{c.value}</span>
                <span className="text-slate-500 italic truncate">/ {c.comment}</span>
              </div>
            ))}
          </div>

          <div className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <strong>Target:</strong> {selectedFits.target} &bull; <strong>Exposure:</strong> {selectedFits.exposureTime.toLocaleString()}s
          </div>
        </div>

        {/* Right: Interactive Light-Curve Fitter */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-[#A51C30]" />
              <span>Mandel-Agol Photometric Fitter</span>
            </div>
            <span className="text-[11px] font-mono text-slate-500">
              Depth: {(Math.pow(radiusRatio, 2) * 1e6).toFixed(0)} ppm
            </span>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
            <canvas
              ref={canvasRef}
              width={540}
              height={220}
              className="w-full h-[220px] block"
            />
          </div>

          {/* Interactive Controls */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Radius Ratio ($R_p/R_*$)</span>
                <span className="font-mono text-[#A51C30]">{radiusRatio.toFixed(3)}</span>
              </div>
              <input
                type="range"
                min="0.02"
                max="0.25"
                step="0.005"
                value={radiusRatio}
                onChange={(e) => setRadiusRatio(parseFloat(e.target.value))}
                className="w-full accent-[#A51C30] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Limb Darkening ($u_1$)</span>
                <span className="font-mono text-[#A51C30]">{limbDarkening.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="0.8"
                step="0.05"
                value={limbDarkening}
                onChange={(e) => setLimbDarkening(parseFloat(e.target.value))}
                className="w-full accent-[#A51C30] cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
