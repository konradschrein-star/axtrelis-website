import React, { useState } from 'react';

export default function Impressum() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="container mx-auto px-4 py-24 text-slate-200">
      <div className="max-w-4xl mx-auto space-y-16">

        {/* Title Section */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Connect & Verify</h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Transparency and trust are the foundation of my work. Here is the legal verification of my identity and business details.
          </p>
        </div>

        {/* Payment Processor Verification Note */}
        <div className="flex justify-center -mt-8 mb-8">
          <div className="bg-amber-900/20 border border-amber-500/30 rounded-full px-6 py-2 backdrop-blur-md">
            <p className="text-sm text-amber-200/90 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              Verification Page: Created for Payment Processor Compliance
            </p>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-xl shadow-2xl relative overflow-hidden">
          {/* Decorative Gradient Blob */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-20 pointer-events-none"></div>

          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">

            {/* Left: Profile Actions */}
            <div className="flex flex-col items-center space-y-6">
              <div className="relative group">
                <div className="w-56 h-56 rounded-full overflow-hidden border-4 border-white/10 bg-slate-800 shadow-2xl transition-transform duration-500 group-hover:scale-105">
                  {!imageError ? (
                    <img
                      src="/images/profile.jpg"
                      alt="Konrad Schreiner"
                      className="w-full h-full object-cover"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-600">
                      <span className="text-6xl font-black">KS</span>
                    </div>
                  )}
                </div>
                {/* Status Indicator */}
                <div className="absolute bottom-4 right-8 w-6 h-6 bg-green-500 border-4 border-slate-900 rounded-full" title="Verified Identity"></div>
              </div>

              <div className="text-center">
                <h2 className="text-2xl font-bold text-white">Konrad Schreiner</h2>
                <div className="text-primary font-medium mt-1">Founder, Axtrelis LLC</div>
              </div>
            </div>

            {/* Right: Legal & Contact Info */}
            <div className="space-y-8">

              {/* Legal Notice */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">Angaben gemäß § 5 TMG</h3>

                <div className="space-y-1 text-base">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-slate-400">Name</span>
                    <span className="text-white font-medium">Konrad Schreiner</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2 pt-2">
                    <span className="text-slate-400">Company</span>
                    <span className="text-white font-medium">Axtrelis LLC</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-slate-400">Address</span>
                    <span className="text-white font-medium text-right">
                      Johann-Meyer-Straße<br />
                      01097 Dresden, Germany
                    </span>
                  </div>
                </div>
              </div>

              {/* Contact Actions */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">Contact Channels</h3>

                <div className="grid gap-3">
                  <a href="mailto:konrad.schrein@gmail.com" className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 hover:scale-[1.02] transition-all border border-white/5 group">
                    <div className="flex items-center space-x-3">
                      <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-slate-300 group-hover:text-white">konrad.schrein@gmail.com</span>
                    </div>
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">Priority</span>
                  </a>

                  <a href="tel:+4915785471426" className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 hover:scale-[1.02] transition-all border border-white/5 group">
                    <div className="flex items-center space-x-3">
                      <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="text-slate-300 group-hover:text-white">+49 157 85471426</span>
                    </div>
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Footer Info */}
          <div className="mt-12 pt-6 border-t border-white/5 text-center text-xs text-slate-500 space-y-2">
            <p>VAT ID (Umsatzsteuer-Identifikationsnummer): <span className="text-slate-400">Pending</span></p>
            <p>
              Platform of the EU Commission regarding online dispute resolution: <br />
              <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white underline">https://ec.europa.eu/consumers/odr</a>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
