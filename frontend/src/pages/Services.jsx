import React from 'react';
import { 
  Building2, 
  FileText, 
  FileCheck, 
  ShieldCheck, 
  Briefcase, 
  Users, 
  Globe, 
  Search, 
  Rocket, 
  Gavel,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Services({ setConsultationOpen }) {
  const allServices = [
    {
      title: 'Company Incorporation',
      icon: <Building2 className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      desc: 'Incorporation of Private Limited, Public Limited, Section 8 (NGO), and One Person Companies (OPC). We manage DSC, DIN, SPICe+ filing, PAN, TAN, and bank opening documentation.',
      features: ['Name Reservation (RUN)', 'Memorandum & Articles (MOA/AOA)', 'Certificate of Incorporation']
    },
    {
      title: 'ROC Compliance',
      icon: <FileText className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      desc: 'Mandatory filings with the Registrar of Companies (ROC). Reporting board structures, share transfers, capital changes, appointment of directors, and maintaining statutory registers.',
      features: ['Director Appointments/Resignations', 'Registered Office Changes', 'Capital Restructuring & Allotments']
    },
    {
      title: 'Annual Filing',
      icon: <FileCheck className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      desc: 'Preparation and filing of annual compliance returns for companies and LLPs. Strict verification of financial disclosures and compliance certifications.',
      features: ['Form AOC-4 (Financial Statements)', 'Form MGT-7 (Annual Return)', 'Form Form-11 & Form-8 for LLPs']
    },
    {
      title: 'Secretarial Audit',
      icon: <ShieldCheck className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      desc: 'Rigorous secretarial audits under Section 204 of the Companies Act, 2013 for listed entities and large public companies. Ensures compliance with various regulatory frameworks.',
      features: ['Form MR-3 Drafting', 'Board Process Evaluations', 'Statutory Compliance Reviews']
    },
    {
      title: 'Corporate Governance Advisory',
      icon: <Briefcase className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      desc: 'Structuring policies, board advisory, and committees (Audit, CSR, Nomination & Remuneration). Establishing high standards of compliance and risk management.',
      features: ['CSR Policy Development', 'Board Evaluation Frameworks', 'Code of Conduct Formulations']
    },
    {
      title: 'LLP Registration & Compliance',
      icon: <Users className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      desc: 'End-to-end setup and annual compliance for Limited Liability Partnerships (LLP). Drafting LLP agreements, managing partner admissions, and filing disclosures.',
      features: ['LLP Agreement Drafting', 'Form 8 & Form 11 Submissions', 'Partnership Modifications']
    },
    {
      title: 'FEMA Compliance',
      icon: <Globe className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      desc: 'Advising on Foreign Exchange Management Act (FEMA) guidelines. Reporting foreign direct investment (FDI) inflows, outward remittances, and filing SMF on RBI FIRMS portal.',
      features: ['Single Master Form (SMF) Filing', 'FC-GPR & FC-TRS Reporting', 'FDI Valuations Coordination']
    },
    {
      title: 'Due Diligence',
      icon: <Search className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      desc: 'Comprehensive compliance and legal due diligence for corporate acquisitions, venture funding, and mergers. Reviewing historical filings to discover liability exposures.',
      features: ['Historical ROC Filing Audits', 'Charge Search Reports', 'Compliance Gap Identifications']
    },
    {
      title: 'Startup Advisory',
      icon: <Rocket className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      desc: 'Complete legal framework setup for new startups. DPIIT registration assistance, ESOP structuring advice, shareholder agreements, and early-stage capital restructuring.',
      features: ['DPIIT Startup Recognition', 'ESOP Pool Drafting Assistance', 'Founder Agreement Structuring']
    },
    {
      title: 'Legal & Regulatory Support',
      icon: <Gavel className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      desc: 'Drafting resolutions, minutes, agreements, board policies, and representations. Advisory on business licenses, MSME, and representation before NCLT/RD.',
      features: ['Board Resolution Drafting', 'Statutory Minute Book Writing', 'NCLT Representation Assistance']
    }
  ];

  return (
    <div className="mesh-bg min-h-screen pt-24 pb-16" id="services-page-container">
      {/* Page Header */}
      <section className="py-12 border-b border-slate-100 dark:border-slate-800 bg-white/40 dark:bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest block mb-2">Our Capabilities</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white" id="services-header-title">
            Corporate Compliance & Secretarial Services
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto">
            Ensuring structured compliance, risk reduction, and healthy corporate governance for your enterprise.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-800/80 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Icon Box */}
                  <div className="w-14 h-14 bg-primary-50 dark:bg-primary-950/40 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                    {service.icon}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                    {service.desc}
                  </p>

                  {/* Bullet points */}
                  <ul className="space-y-2 mb-8 border-t border-slate-50 dark:border-slate-800/60 pt-4">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                        <span className="w-1.5 h-1.5 bg-primary-500 rounded-full shrink-0"></span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => setConsultationOpen(true)}
                  className="w-full py-3 bg-slate-50 hover:bg-primary-600 hover:text-white dark:bg-slate-800/50 dark:hover:bg-primary-700 text-slate-800 dark:text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all duration-300"
                  id={`service-card-btn-${index}`}
                >
                  Enquire Service <ArrowRight size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Compliance Desk CTA */}
      <section className="py-12 bg-primary-950 text-white rounded-3xl max-w-6xl mx-auto px-6 md:px-12 shadow-2xl relative overflow-hidden my-8">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-cyan-400 to-transparent"></div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div>
            <h3 className="text-xl md:text-2xl font-bold mb-2">Need a custom compliance package for your business?</h3>
            <p className="text-xs md:text-sm text-primary-200 max-w-xl">
              We offer retainer packages for private companies, LLPs, and startups covering monthly board meeting minutes, annual filings, share certificates issuance, and ongoing advisory.
            </p>
          </div>
          <button
            onClick={() => setConsultationOpen(true)}
            className="px-6 py-3 bg-white text-primary-950 hover:bg-slate-100 font-bold rounded-xl text-sm transition-all shrink-0"
            id="services-cta-retainer-btn"
          >
            Custom Retainer Quote
          </button>
        </div>
      </section>
    </div>
  );
}
