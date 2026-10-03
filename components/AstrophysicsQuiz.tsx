"use client";

import React, { useState } from "react";
import MathFormula from "./MathFormula";
import { Award, CheckCircle2, XCircle, HelpCircle, RotateCcw, ArrowRight, ShieldCheck, Download, Sparkles } from "lucide-react";

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  mathLatex?: string;
  discipline: string;
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "If an exoplanet of radius R_p = 2 R_Earth transits a Solar-type star (R_* = 1.0 R_Sun = 109 R_Earth), what is the expected geometric transit depth?",
    options: ["~ 33.6 ppm (0.0033%)", "~ 336 ppm (0.0336%)", "~ 3,360 ppm (0.336%)", "~ 18,300 ppm (1.83%)"],
    correctIndex: 1,
    explanation: "The transit depth is the square of the planet-to-star radius ratio. (2 / 109)^2 = 0.0003366, which is approximately 336 parts-per-million (ppm).",
    mathLatex: "\\delta = \\left(\\frac{R_p}{R_*}\\right)^2 = \\left(\\frac{2}{109}\\right)^2 \\approx 3.36 \\times 10^{-4} = 336.6\\,\\text{ppm}",
    discipline: "Exoplanetary Astrophysics",
  },
  {
    id: 2,
    question: "According to General Relativity, for a maximally spinning Kerr black hole (a* -> 1), what happens to the radius of the Innermost Stable Circular Orbit (r_ISCO) for prograde equatorial orbits?",
    options: [
      "It expands outward to 12 GM/c²",
      "It remains fixed at 6 GM/c² (same as Schwarzschild)",
      "It contracts inward to 1 GM/c² (coinciding with the event horizon)",
      "It vanishes into the spacetime singularity"
    ],
    correctIndex: 2,
    explanation: "Frame-dragging in extreme Kerr metrics pulls the prograde ISCO from 6 GM/c² down to 1 GM/c² (r_ISCO = r_+ = GM/c²), maximizing radiative accretion efficiency up to 42%.",
    mathLatex: "r_{\\text{ISCO}}^{\\text{prograde}}(a^* \\to 1) = \\frac{GM}{c^2}, \\qquad \\eta_{\\text{max}} = 1 - \\sqrt{1 - \\frac{2}{3r_{\\text{ISCO}}}} \\approx 42.3\\%",
    discipline: "Relativistic Astrophysics",
  },
  {
    id: 3,
    question: "JWST confirmed the Lyman break of galaxy JADES-GS-z14-0 at spectroscopic redshift z = 14.32. How long after the Big Bang did we observe this galaxy?",
    options: ["~ 1.2 billion years", "~ 290 million years", "~ 80 million years", "~ 4.5 billion years"],
    correctIndex: 1,
    explanation: "Under the standard Planck Lambda-CDM cosmological chronology (H0 = 67.4 km/s/Mpc), z = 14.32 corresponds to an epoch just ~290 million years post-Big Bang (lookback time of ~13.5 billion years).",
    mathLatex: "t(z=14.32) = \\int_{14.32}^{\\infty} \\frac{dz'}{(1+z')H(z')} \\approx 290\\,\\text{Myr}",
    discipline: "Observational Cosmology",
  },
  {
    id: 4,
    question: "Why does Saturn's moon Enceladus possess orthophosphate ion concentrations 100 to 1,000 times higher than Earth's oceans?",
    options: [
      "Continuous volcanic sulfur precipitation",
      "Alkaline carbonate-rich conditions (pH 9-11) that prevent calcium phosphate (apatite) precipitation",
      "Heavy cometary organic meteoroid impacts",
      "Cryogenic nitrogen sublimation"
    ],
    correctIndex: 1,
    explanation: "High dissolved carbonate/bicarbonate concentrations bind free calcium ions, preventing insoluble apatite precipitation and allowing orthophosphate to dissolve at millimolar levels.",
    mathLatex: "\\text{Ca}_5(\\text{PO}_4)_3\\text{OH} + 3\\text{CO}_3^{2-} + 3\\text{H}_2\\text{O} \\rightleftharpoons 5\\text{CaCO}_3 + 3\\text{HPO}_4^{2-} + 4\\text{OH}^-",
    discipline: "Astrobiology & Ocean Worlds",
  },
  {
    id: 5,
    question: "What fundamental property of gravitational waves allows them to travel across cosmological billions of light-years without dust extinction or absorption?",
    options: [
      "They are composed of ultra-high energy gamma photons",
      "They propagate as transverse quadrupolar ripples in spacetime geometry itself, interacting only via weak gravitational coupling",
      "They are shielded by dark matter cosmic filaments",
      "They travel faster than the speed of light"
    ],
    correctIndex: 1,
    explanation: "Gravitational waves are perturbations in spacetime curvature (h_mu_nu). Because matter couples to gravity with G / c^4, cosmic gas, dust, and stars cannot attenuate or scatter them.",
    mathLatex: "\\square \\bar{h}_{\\mu\\nu} = -\\frac{16\\pi G}{c^4} T_{\\mu\\nu}",
    discipline: "Gravitational Wave Physics",
  },
];

export default function AstrophysicsQuiz() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(new Array(QUESTIONS.length).fill(null));
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [userName, setUserName] = useState<string>("Astrophysics Scholar");
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const q = QUESTIONS[currentIdx];
  const selectedOption = selectedAnswers[currentIdx];

  const handleSelect = (optIdx: number) => {
    if (selectedOption !== null) return; // Prevent changing after selection
    const newAnswers = [...selectedAnswers];
    newAnswers[currentIdx] = optIdx;
    setSelectedAnswers(newAnswers);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setShowExplanation(selectedAnswers[currentIdx + 1] !== null);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
      setShowExplanation(selectedAnswers[currentIdx - 1] !== null);
    }
  };

  const handleRestart = () => {
    setSelectedAnswers(new Array(QUESTIONS.length).fill(null));
    setCurrentIdx(0);
    setShowExplanation(false);
    setIsCompleted(false);
  };

  // Calculate Score
  const score = selectedAnswers.reduce((acc: number, ans, idx) => {
    return ans === QUESTIONS[idx].correctIndex ? acc + 1 : acc;
  }, 0);

  const scorePercentage = Math.round((score / QUESTIONS.length) * 100);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-8">
      {!isCompleted ? (
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-mono font-bold text-[#A51C30] uppercase tracking-wider">
                {q.discipline} &bull; Question 0{currentIdx + 1} of 0{QUESTIONS.length}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                Astrophysics Research Fellow Assessment
              </h2>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center gap-2">
              <div className="w-32 bg-slate-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#A51C30] h-full transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
              <span className="text-xs font-mono font-bold text-slate-600">
                {currentIdx + 1}/{QUESTIONS.length}
              </span>
            </div>
          </div>

          {/* Question Text */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
              {q.question}
            </h3>
          </div>

          {/* Options Grid */}
          <div className="space-y-3">
            {q.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === q.correctIndex;
              let btnClass = "bg-white border-slate-200 hover:border-slate-300 text-slate-700";

              if (selectedOption !== null) {
                if (isCorrect) {
                  btnClass = "bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold";
                } else if (isSelected && !isCorrect) {
                  btnClass = "bg-rose-50 border-rose-300 text-rose-900 font-semibold";
                } else {
                  btnClass = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
                }
              }

              return (
                <button
                  key={idx}
                  disabled={selectedOption !== null}
                  onClick={() => handleSelect(idx)}
                  className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm transition flex items-center justify-between shadow-2xs ${btnClass}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-700 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>

                  {selectedOption !== null && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {selectedOption !== null && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {showExplanation && (
            <div className="p-5 rounded-2xl bg-rose-50/70 text-slate-800 border border-rose-200 space-y-3 animate-in fade-in duration-200">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#A51C30] uppercase">
                <HelpCircle className="w-4 h-4" />
                <span>Astrophysical Solution &amp; Derivation</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-serif">
                {q.explanation}
              </p>
              {q.mathLatex && (
                <div className="pt-2 border-t border-rose-200/80">
                  <MathFormula math={q.mathLatex} block allowCopy />
                </div>
              )}
            </div>
          )}

          {/* Footer Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={handlePrev}
              disabled={currentIdx === 0}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50 disabled:opacity-40 transition"
            >
              Previous Question
            </button>

            {selectedOption !== null && (
              <button
                onClick={handleNext}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white text-xs font-semibold transition shadow-md shadow-rose-950/20"
              >
                <span>{currentIdx === QUESTIONS.length - 1 ? "Complete Assessment & View Certificate" : "Next Question"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Completion Certificate View */
        <div className="space-y-8 text-center max-w-2xl mx-auto py-4">
          <div className="space-y-3">
            <div className="w-16 h-16 rounded-full bg-rose-50 text-[#A51C30] border border-rose-200 flex items-center justify-center mx-auto shadow-md">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Assessment Completed!
            </h2>
            <p className="text-sm text-slate-600">
              You scored <strong className="text-[#A51C30]">{score} out of {QUESTIONS.length} ({scorePercentage}%)</strong> on the Peer-Reviewed Astrophysics Assessment.
            </p>
          </div>

          {/* Name Input */}
          <div className="max-w-sm mx-auto space-y-1 text-left">
            <label className="text-xs font-mono text-slate-500 block">Enter Name for Certificate:</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm text-slate-900 font-semibold focus:outline-none focus:border-[#A51C30]"
            />
          </div>

          {/* Generated Certificate Card */}
          <div className="p-8 rounded-3xl bg-white text-slate-900 border-2 border-amber-400 shadow-xl relative space-y-5 text-center overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/50 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-1">
              <span className="text-[10px] font-mono tracking-widest uppercase text-amber-700 block font-bold">
                Center for Astrophysics &bull; Open Science Initiative
              </span>
              <h3 className="text-xl sm:text-2xl font-black font-serif tracking-tight text-slate-900">
                Certificate of Astrophysics Fellowship
              </h3>
            </div>

            <div className="py-4 border-y border-amber-200/80 space-y-2">
              <span className="text-xs text-slate-500 font-serif italic block">This credential validates that</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#A51C30] font-serif">
                {userName || "Astrophysics Scholar"}
              </div>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                has successfully demonstrated proficiency in exoplanetary transmission spectrometry, Kerr black hole spacetime metrics, and cosmological Lambda-CDM expansion chronologies.
              </p>
            </div>

            <div className="flex flex-wrap justify-between items-center text-[10px] font-mono text-slate-500 pt-1 gap-2">
              <span>Verification Score: <strong className="text-slate-900">{scorePercentage}%</strong></span>
              <span>Issued: October 2026</span>
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">VERIFIED PEER-REVIEW</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={handleRestart}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Assessment</span>
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white text-xs font-semibold transition shadow-md shadow-rose-950/20"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Print Certificate</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
