import React from "react";
import { Metadata } from "next";
import { Shield, Lock } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy & Open Science Data Charter | Harvard Astrophysics",
  description: "Harvard University Center for Astrophysics privacy policy, telemetry logging policies, cookie governance, and adherence to open access academic compliance.",
};

export default function PrivacyPage() {
  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <Shield className="w-4 h-4" />
            <span>Open Science Compliance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Privacy Policy & Data Ethics Charter
          </h1>

          <div className="text-xs font-mono text-slate-400 pb-4 border-b border-slate-100">
            Effective Date: January 1, 2026 • Version 3.2
          </div>

          <div className="space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">1. Institutional Commitment</h2>
              <p>
                The Harvard Center for Astrophysics operates strictly in service of scientific research and public education. We do not sell, rent, monetize, or broker personal user data to third-party commercial entities.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">2. Information We Collect</h2>
              <p>
                When querying our open REST endpoints, downloading FITS images, or utilizing our interactive spectral simulators, anonymous operational logs (IP address, user agent, request timestamps, and query parameters) are recorded strictly for traffic load balancing, DDoS mitigation, and server capacity planning.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">3. Scientific Newsletter & Email Communications</h2>
              <p>
                If you subscribe to the Harvard Astrophysics Research Dispatch, your email address is stored securely and used solely to transmit periodic scientific syntheses, launch alerts, and APOD highlights. You may unsubscribe at any time via the one-click header link.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">4. Open Data & Third-Party Telemetry</h2>
              <p>
                Our telemetry stream incorporates public orbital and ephemeris data provided by NASA, ESA, STScI, and Caltech IPAC. When interacting with external federated queries (e.g., direct TAP endpoints), requests are subject to the respective host agency&apos;s open data policies.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
