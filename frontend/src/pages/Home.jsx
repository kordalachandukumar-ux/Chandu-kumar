import React, { useState } from 'react';
import { ArrowRight, Star, ShieldCheck, Clock, Users, ArrowUpRight, HelpCircle, Check, Award, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import StatsCounter from '../components/StatsCounter';

export default function Home({ setActivePage, setConsultationOpen }) {
  const [openFaq, setOpenFaq] = useState(null);

  const featuredServices = [
    { title: 'Company Incorporation', icon: '🏢', desc: 'End-to-end support for incorporating Private Limited, Public Limited, and One Person Companies (OPC).' },
    { title: 'ROC Compliance', icon: '📝', desc: 'Filing annual forms, maintaining registers, and ensuring strict compliance with the MCA V3 portal guidelines.' },
    { title: 'Secretarial Audit', icon: '🔍', desc: 'Rigorous secretarial audits under Section 204 of the Companies Act, 2013 to identify compliance loopholes.' },
    { title: 'Corporate Governance', icon: '⚖️', desc: 'Formulating governance frameworks, drafting board policies, and advising board of directors.' }
  ];

  const benefits = [
    { title: 'Experienced Professionals', desc: 'Led by CS P. Srinivas with years of practical regulatory experience.', icon: <Award className="w-6 h-6 text-primary-600 dark:text-primary-400" /> },
    { title: 'Timely Compliance', desc: 'Zero tolerances for delays. We keep you compliant ahead of deadlines.', icon: <Clock className="w-6 h-6 text-primary-600 dark:text-primary-400" /> },
    { title: 'Client-Centric Approach', desc: 'Personalized secretarial solutions tailored to your unique startup or corporate structure.', icon: <Users className="w-6 h-6 text-primary-600 dark:text-primary-400" /> },
    { title: 'Transparency & Integrity', desc: 'Adhering to the highest standards of professional ethics and ICSI guidelines.', icon: <ShieldCheck className="w-6 h-6 text-primary-600 dark:text-primary-400" /> }
  ];

  const testimonials = [
    { name: 'K. Vamsi', role: 'Director, Vamsi Tech Solutions Ltd', quote: 'P Srinivas & Associates streamlined our entire ROC annual filing process. Their attention to detail on the new MCA V3 portal saved us from significant compliance errors.' },
    { name: 'K. Vishnu Vardhan', role: 'Founder, Hyderabad Startup Labs', quote: 'The startup advisory and LLP incorporation services were incredibly swift. They explained foreign direct investment compliance in simple terms.' },
    { name: 'A. R. K. Prasad', role: 'Partner, ARK Legal Group', quote: 'CS P. Srinivas brings immense governance expertise. His secretarial audit report for our public company was thorough and helped resolve critical structural issues.' }
  ];

  const faqs = [
    { q: 'What is the due date for filing ROC Annual Returns?', a: 'Under the Companies Act, 2013, the financial statements (Form AOC-4) must be filed within 30 days of the Annual General Meeting (AGM), and the annual return (Form MGT-7) must be filed within 60 days of the AGM. Failing to file triggers a daily penalty of Rs. 100 per form.' },
    { q: 'For whom is a Secretarial Audit mandatory under Section 204?', a: 'Every listed company, public company with a paid-up share capital of Rs. 50 crore or more, or public company with a turnover of Rs. 250 crore or more is required to undergo a Secretarial Audit under Section 204 of the Companies Act.' },
    { q: 'How long does it take to incorporate a Private Limited Company in India?', a: 'With correct documentation, the company incorporation process via the SPICe+ web form on the MCA portal takes approximately 5 to 7 business days, including PAN, TAN, and DSC generation.' },
    { q: 'Can a foreign national become a director or shareholder in an Indian company?', a: 'Yes, a foreign national can become a director (provided at least one director is a resident of India) and a shareholder, subject to foreign direct investment (FDI) guidelines and FEMA regulations.' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <div className="mesh-bg min-h-screen pt-24" id="home-page-container">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24" id="hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 flex flex-col items-start"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-50 dark:bg-primary-950/50 border border-primary-200/50 dark:border-primary-900/50 text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-6">
                <ShieldCheck size={14} /> Certified Compliance Professionals
              </span>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight mb-6">
                Professional Corporate <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-cyan-500 dark:from-primary-400 dark:to-cyan-400">
                  Compliance & Secretarial Services
                </span>
              </h1>
              
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed max-w-2xl">
                Helping businesses stay compliant, governed, and growth-ready. P Srinivas & Associates simplifies complex Indian corporate regulations so you can focus on scale.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <button
                  onClick={() => setConsultationOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-500/10 hover:scale-[1.03] active:scale-98 transition-all flex items-center justify-center gap-2"
                  id="hero-cta-consultation"
                >
                  Book Consultation <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => {
                    setActivePage('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-800 dark:text-white font-bold rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:scale-[1.03] transition-all flex items-center justify-center"
                  id="hero-cta-contact"
                >
                  Contact Us
                </button>
              </div>
            </motion.div>

            {/* Illustration/Credentials Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-full max-w-md p-6 bg-white dark:bg-slate-900/80 backdrop-blur-md shadow-2xl rounded-2xl border border-slate-100 dark:border-slate-800/60 overflow-hidden group">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary-500/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                
                <div className="border-b border-slate-100 dark:border-slate-800/80 pb-6 mb-6">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] tracking-widest uppercase font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/50 px-2.5 py-1 rounded">
                      CS Practice Profile
                    </span>
                    <span className="text-xs text-slate-400">Est. 2011</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">CS P. Srinivas</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Proprietor, P Srinivas & Associates</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex gap-3 items-start">
                    <Check className="text-emerald-500 shrink-0 mt-0.5" size={16} />
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">ICSI Fellowship</p>
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">FCS Membership No. 14006</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Check className="text-emerald-500 shrink-0 mt-0.5" size={16} />
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Certificate of Practice</p>
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">CP Number: 23988</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Check className="text-emerald-500 shrink-0 mt-0.5" size={16} />
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Hyderabad Jurisdiction</p>
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">S.R. Nagar Corporate Office</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setActivePage('team');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 text-primary-600 dark:text-primary-400 font-bold rounded-xl text-sm transition-colors flex items-center justify-center gap-1.5"
                  id="hero-view-credentials"
                >
                  View Founder Credentials <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="py-12 border-y border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/30 backdrop-blur-sm" id="stats-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatsCounter target={15} suffix="+" label="Years of Expertise" />
            <StatsCounter target={1000} suffix="+" label="Compliances Resolved" />
            <StatsCounter target={250} suffix="+" label="Corporate Clients" />
            <StatsCounter target={10} suffix="+" label="Experienced Team" />
          </div>
        </div>
      </section>

      {/* 3. Services Overview */}
      <section className="py-20" id="services-overview-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-3">Our Core Expertise</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">Simplified Corporate Solutions</p>
            <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-lg mx-auto">Providing precise, error-free regulatory compliance across major business sectors.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {featuredServices.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md border border-slate-100 dark:border-slate-850 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <span className="text-4xl mb-4 block">{service.icon}</span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActivePage('services');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-xs font-bold text-primary-600 dark:text-primary-400 flex items-center gap-1 hover:underline"
                  id={`service-readmore-${index}`}
                >
                  Learn More <ArrowRight size={12} />
                </button>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <button
              onClick={() => {
                setActivePage('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-800 dark:text-white font-bold rounded-xl text-sm transition-all"
              id="view-all-services-btn"
            >
              View All 10+ Compliance Services <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-20 bg-slate-100/50 dark:bg-slate-900/40 backdrop-blur-sm border-y border-slate-100 dark:border-slate-800" id="why-choose-us-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-3 block">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
                Partnering in Corporate Governance and Business Growth
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                Compliance is not just about avoiding regulatory penalties; it is about building enterprise trust. We ensure complete transparency, timely documentation, and strategic insights.
              </p>
              <button
                onClick={() => {
                  setActivePage('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl text-sm shadow-md transition-colors"
                id="why-choose-us-about-btn"
              >
                Learn More About Our Philosophy
              </button>
            </div>
            
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80">
                  <div className="w-12 h-12 bg-primary-50 dark:bg-primary-950/40 rounded-xl flex items-center justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">{benefit.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="py-20" id="testimonials-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-3">Testimonials</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">Trusted by Entrepreneurs & Boards</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80 relative flex flex-col justify-between">
                <div className="flex gap-1 mb-4 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-355 italic leading-relaxed mb-6">
                  "{t.quote}"
                </p>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">{t.name}</h4>
                  <p className="text-xs text-slate-400 font-medium mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQs Accordion */}
      <section className="py-20 bg-slate-100/50 dark:bg-slate-900/40 backdrop-blur-sm border-t border-slate-100 dark:border-slate-800" id="faq-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-3">FAQ Section</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">Frequently Asked Compliance Questions</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm border border-slate-150 dark:border-slate-800"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  id={`faq-question-btn-${idx}`}
                >
                  <span className="font-bold text-sm md:text-base text-slate-900 dark:text-white pr-4">
                    {faq.q}
                  </span>
                  <HelpCircle size={18} className="text-slate-400 shrink-0" />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 pt-2 text-xs md:text-sm text-slate-500 dark:text-slate-400 border-t border-slate-50 dark:border-slate-800/50 leading-relaxed" id={`faq-answer-${idx}`}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Call To Action Preview */}
      <section className="py-20 relative overflow-hidden bg-primary-950 text-white" id="cta-section">
        {/* Background Gradients */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-400 via-primary-500 to-navy-950"></div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">
            Ensure Perfect Corporate Governance & Compliance
          </h2>
          <p className="text-base md:text-lg text-primary-200 mb-8 max-w-2xl mx-auto leading-relaxed">
            Get professional guidance on company incorporation, ROC annual filings, FEMA documentation, and corporate laws from CS P. Srinivas.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setConsultationOpen(true)}
              className="w-full sm:w-auto px-8 py-4 bg-white text-primary-950 hover:bg-slate-100 font-bold rounded-xl shadow-lg transition-all"
              id="cta-preview-consultation-btn"
            >
              Book Corporate Consultation
            </button>
            <button
              onClick={() => {
                setActivePage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white hover:bg-white/10 font-bold rounded-xl transition-all"
              id="cta-preview-contact-btn"
            >
              Visit Contact Desk
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
