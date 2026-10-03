"use client";

import React, { useState } from "react";
import { Mail, MapPin, Send, MessageSquare, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    institution: "",
    subject: "Research Collaboration",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Contact & Collaboration" }]} />

        {/* Header */}
        <div className="mb-12 space-y-4 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <Mail className="w-4 h-4" />
            <span>Academic Communications</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Contact the Institute
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Reach out for research collaboration proposals, observational time requests, postdoctoral fellowship inquiries, or public dataset inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xs">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Communication Dispatched</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you for reaching out to the Harvard Astrophysics Directorate. An investigator will review your communication within 2 business days.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white font-semibold text-xs transition shadow-md shadow-rose-950/20"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Dr. Jane Smith"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#A51C30]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Institutional Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="j.smith@astronomy.edu"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#A51C30]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Affiliation / Institution
                    </label>
                    <input
                      type="text"
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      placeholder="Caltech / STScI / CERN"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#A51C30]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#A51C30]"
                    >
                      <option value="Research Collaboration">Research Collaboration</option>
                      <option value="Postdoctoral Fellowship">Postdoctoral Fellowship</option>
                      <option value="Dataset API Access">Dataset API Access</option>
                      <option value="Press & Media">Press & Media Inquiries</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Research Proposal / Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details on your research program, target datasets, or inquiry..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#A51C30]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#A51C30] hover:bg-[#A51C30] text-white font-bold text-xs transition flex items-center justify-center gap-2 shadow-md shadow-sky-600/20"
                >
                  <span>Dispatch Communication</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Contact Details & Affiliations */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-slate-900">Physical & Regional Nodes</h3>
              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#A51C30] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Primary Research Headquarters</strong>
                    <span>Harvard Center for Astrophysics, 60 Garden Street, Cambridge, MA 02138, USA</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-2 border-t border-slate-100">
                  <MapPin className="w-4 h-4 text-[#A51C30] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">European Liaison Center</strong>
                    <span>Karl-Schwarzschild-Straße 2, 85748 Garching bei München, Germany</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl shadow-xl space-y-3">
              <span className="text-[10px] uppercase font-mono tracking-widest text-rose-300">Open Office Hours</span>
              <h4 className="text-base font-bold">Public Scientific Colloquium</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Join our bi-weekly virtual symposiums featuring guest astrophysicists and JWST observers discussing newly reduced spectral releases.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
