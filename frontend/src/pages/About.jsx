import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Target, Eye, Award, CheckCircle2, Shield } from 'lucide-react';

export default function About({ setActivePage }) {
  const values = [
    { title: 'Ethical Integrity', desc: 'Operating with complete transparency, strictly adhering to the Code of Conduct laid down by the ICSI.', icon: <Scale className="w-5 h-5 text-primary-600 dark:text-primary-400" /> },
    { title: 'Timely Compliance', desc: 'Understanding the commercial cost of delays. We work proactively to ensure timely filings.', icon: <CheckCircle2 className="w-5 h-5 text-primary-600 dark:text-primary-400" /> },
    { title: 'Professional Excellence', desc: 'Maintaining high standards of research and legal accuracy across secretarial audits.', icon: <Award className="w-5 h-5 text-primary-600 dark:text-primary-400" /> },
    { title: 'Client Confidentiality', desc: 'Strict data security frameworks. Your corporate structure and secrets are safe.', icon: <Shield className="w-5 h-5 text-primary-600 dark:text-primary-400" /> }
  ];

  return (
    <div className="mesh-bg min-h-screen pt-24 pb-16" id="about-page-container">
      {/* 1. Page Header */}
      <section className="py-12 border-b border-slate-100 dark:border-slate-800 bg-white/40 dark:bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest block mb-2">Who We Are</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white" id="about-header-title">
            About P Srinivas & Associates
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto">
            A premium Company Secretaries firm in Hyderabad committed to corporate governance, compliance management, and strategic corporate legal solutions.
          </p>
        </div>
      </section>

      {/* 2. Intro Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Block */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
                Helping Enterprises Stay Compliant, Governed, and Growth Ready.
              </h2>
              <p className="text-sm md:text-base text-slate-650 dark:text-slate-350 leading-relaxed">
                Founded by **CS P. Srinivas**, a Fellow Member of the Institute of Company Secretaries of India (ICSI), our firm provides comprehensive regulatory support to small businesses, fast-growing startups, and large public entities.
              </p>
              <p className="text-sm md:text-base text-slate-650 dark:text-slate-350 leading-relaxed">
                Headquartered in S.R. Nagar, Hyderabad, we work as strategic compliance partners. We specialize in navigating the Ministry of Corporate Affairs (MCA V3 portal) systems, handling Reserve Bank of India (RBI) FEMA reporting, and executing detailed corporate due diligence.
              </p>
              
              <div className="pt-4 border-t border-slate-150 dark:border-slate-850 grid grid-cols-2 gap-6">
                <div>
                  <span className="block text-3xl font-bold text-primary-600 dark:text-primary-400">15+</span>
                  <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Years Experience</span>
                </div>
                <div>
                  <span className="block text-3xl font-bold text-primary-600 dark:text-primary-400">100%</span>
                  <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Compliance Record</span>
                </div>
              </div>
            </div>

            {/* Right Block: Vision & Mission Cards */}
            <div className="lg:col-span-6 space-y-6">
              {/* Mission Card */}
              <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-primary-50 dark:bg-primary-950/40 rounded-xl flex items-center justify-center shrink-0">
                    <Target className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Our Mission</h3>
                    <p className="text-sm text-slate-550 dark:text-slate-400 leading-relaxed">
                      To safeguard business interests by delivering seamless, error-free secretarial, legal, and regulatory compliance services, promoting healthy corporate citizenship.
                    </p>
                  </div>
                </div>
              </div>

              {/* Vision Card */}
              <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-primary-50 dark:bg-primary-950/40 rounded-xl flex items-center justify-center shrink-0">
                    <Eye className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Our Vision</h3>
                    <p className="text-sm text-slate-550 dark:text-slate-400 leading-relaxed">
                      To be recognized as a premier corporate advisory and compliance governance desk, enabling businesses to scale securely in compliance with the changing legal landscape.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="py-16 bg-slate-100/50 dark:bg-slate-900/30 border-y border-slate-100 dark:border-slate-850" id="values-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-2">Our Foundation</h2>
            <p className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">Our Professional Values</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xs border border-slate-100 dark:border-slate-800/80">
                <div className="w-10 h-10 bg-primary-50 dark:bg-primary-950/40 rounded-lg flex items-center justify-center mb-4">
                  {v.icon}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{v.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ICSI/Regulatory Compliant Banner */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-white dark:bg-slate-900 p-8 md:p-12 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-850">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Authorized Practitioner and Professional Advisors
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-6 leading-relaxed">
            All audits and corporate advisory services are performed under the direct oversight of CS P. Srinivas, fellow member of ICSI. We strictly adhere to corporate secretarial standards (SS-1, SS-2) to ensure supreme accuracy.
          </p>
          <button
            onClick={() => setActivePage('contact')}
            className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl text-sm transition-colors shadow-md"
            id="about-connect-btn"
          >
            Connect With Our Desk
          </button>
        </div>
      </section>
    </div>
  );
}
