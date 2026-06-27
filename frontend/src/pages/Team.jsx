import React from 'react';
import { Award, BookOpen, Scale, Landmark, Quote, CheckCircle2 } from 'lucide-react';

export default function Team({ setConsultationOpen }) {
  const credentials = [
    { label: 'Fellowship Membership (ICSI)', val: 'FCS No. 14006', icon: <Award className="w-5 h-5 text-primary-600 dark:text-primary-400" /> },
    { label: 'Certificate of Practice (CP)', val: 'CP No. 23988', icon: <Landmark className="w-5 h-5 text-primary-600 dark:text-primary-400" /> },
    { label: 'Academic Qualifications', val: 'M.Com, LL.B, FCS', icon: <BookOpen className="w-5 h-5 text-primary-600 dark:text-primary-400" /> }
  ];

  const expertises = [
    'Secretarial Audits under Section 204',
    'MCA V3 Web Portal Filings',
    'FEMA Compliance & RBI Liaisoning',
    'NCLT Mergers & Debt Reductions Representation',
    'Corporate Structuring & Shareholding Layouts',
    'LLP and Public Company Statutory Governance'
  ];

  return (
    <div className="mesh-bg min-h-screen pt-24 pb-16" id="team-page-container">
      {/* Page Header */}
      <section className="py-12 border-b border-slate-100 dark:border-slate-800 bg-white/40 dark:bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest block mb-2">Our Leadership</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white" id="team-header-title">
            Founder & Leadership
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto">
            Governed by experience, driven by integrity. Learn more about the expertise guiding P Srinivas & Associates.
          </p>
        </div>
      </section>

      {/* Founder Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Block: Photo Placeholder / Credentials */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-3xl overflow-hidden aspect-[4/5] shadow-lg border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center p-8 text-center group">
                {/* Decorative Pattern */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-500 to-transparent"></div>
                
                {/* Scale Emblem representation */}
                <div className="w-24 h-24 rounded-full bg-primary-600/10 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Scale size={48} className="stroke-[1.5]" />
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">CS P. Srinivas</h3>
                <p className="text-sm text-primary-600 dark:text-primary-400 font-semibold tracking-wider uppercase mb-6">
                  Founder & Proprietor
                </p>
                <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
                  <p>Admitted Member of ICSI</p>
                  <p>Hyderabad Chapter of SIRC</p>
                </div>
              </div>

              {/* Dynamic Credentials Widget */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80 space-y-4">
                {credentials.map((cred, idx) => (
                  <div key={idx} className="flex gap-4 items-center border-b border-slate-50 dark:border-slate-800/50 last:border-0 pb-3 last:pb-0">
                    <div className="w-10 h-10 bg-primary-50 dark:bg-primary-950/40 rounded-lg flex items-center justify-center shrink-0">
                      {cred.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">{cred.label}</p>
                      <p className="text-sm font-bold text-slate-850 dark:text-slate-250">{cred.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Block: Biography & Message */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-4">
                  CS P. Srinivas, M.Com, LL.B, FCS
                </h2>
                <p className="text-sm md:text-base text-slate-600 dark:text-slate-350 leading-relaxed mb-6">
                  CS P. Srinivas is a distinguished Fellow Company Secretary (FCS) and legal professional with a broad expertise in corporate laws, financial advisory, and regulatory approvals. As the founder of P Srinivas & Associates, he manages corporate structures and statutory audits for leading corporations in Hyderabad and across India.
                </p>
                <p className="text-sm md:text-base text-slate-600 dark:text-slate-350 leading-relaxed">
                  He regularly advises corporate boards on capital structure transformations, foreign direct investments, joint ventures, and statutory compliance under the Indian Companies Act, 2013. With his legal background (LL.B), he assists clients with compliance litigation, charge search reports, and representation processes before the Regional Director (RD) and Registrar of Companies (ROC).
                </p>
              </div>

              {/* Message from Founder */}
              <div className="bg-primary-50/50 dark:bg-slate-900 p-6 md:p-8 rounded-2xl border border-primary-100 dark:border-slate-800 relative">
                <Quote className="absolute top-4 right-4 w-12 h-12 text-primary-200 dark:text-slate-800 shrink-0 opacity-40" />
                <h3 className="text-sm font-bold text-primary-700 dark:text-primary-400 uppercase tracking-widest mb-3">Founder's Message</h3>
                <p className="text-sm md:text-base text-slate-700 dark:text-slate-300 italic leading-relaxed relative z-10">
                  "Compliance is often viewed as a regulatory challenge, but we believe it is the cornerstone of trust and commercial growth. A transparent enterprise built on sound governance naturally attracts capital and survives business cycles."
                </p>
              </div>

              {/* Areas of Practice list */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Specialized Practice Areas</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {expertises.map((exp, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start">
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-xs md:text-sm font-medium text-slate-700 dark:text-slate-300">
                        {exp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA button */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <button
                  onClick={() => setConsultationOpen(true)}
                  className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl text-sm shadow-md transition-colors"
                  id="team-founder-connect-btn"
                >
                  Schedule Consultation with CS P. Srinivas
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
