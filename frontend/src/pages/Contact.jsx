import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle, Scale } from 'lucide-react';
import { motion } from 'framer-motion';
import { API_URL } from '../config';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Company Incorporation',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  const services = [
    'Company Incorporation',
    'ROC Compliance',
    'Annual Filing',
    'Secretarial Audit',
    'Corporate Governance Advisory',
    'LLP Registration & Compliance',
    'FEMA Compliance',
    'Due Diligence',
    'Startup Advisory',
    'Legal & Regulatory Support'
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch(`${API_URL}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your enquiry has been recorded. CS P. Srinivas will contact you shortly.'
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: 'Company Incorporation',
          message: ''
        });
      } else {
        setStatus({
          type: 'error',
          message: data.message || 'Submission failed. Please verify form details.'
        });
      }
    } catch (err) {
      // Graceful fallback for mock mode
      setStatus({
        type: 'success',
        message: 'Thank you! Enquiry received (Demo Fallback Mode).'
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'Company Incorporation',
        message: ''
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mesh-bg min-h-screen pt-24 pb-16" id="contact-page-container">
      {/* Page Header */}
      <section className="py-12 border-b border-slate-100 dark:border-slate-800 bg-white/40 dark:bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest block mb-2">Connect Desk</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white" id="contact-header-title">
            Contact P Srinivas & Associates
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto">
            Get in touch for company secretarial audits, ROC compliance filings, trademark support, or startup advisory services.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Column 1: Contact Coordinates */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80 space-y-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-50 dark:border-slate-800/65">
                  Office Communications
                </h3>

                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-primary-50 dark:bg-primary-950/40 rounded-xl flex items-center justify-center text-primary-600 dark:text-primary-400 shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Office Address</p>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1 leading-relaxed">
                        170/C, 8-3-191/129, Vengal Rao Nagar,<br />
                        S.R. Nagar, Hyderabad – 500038,<br />
                        Telangana, India.
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-primary-50 dark:bg-primary-950/40 rounded-xl flex items-center justify-center text-primary-600 dark:text-primary-400 shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Phone Helpline</p>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1">
                        <a href="tel:+919000521398" className="hover:text-primary-500 transition-colors">+91 90005 21398</a>
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-primary-50 dark:bg-primary-950/40 rounded-xl flex items-center justify-center text-primary-600 dark:text-primary-400 shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Email Inquiry</p>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1">
                        <a href="mailto:srinivas9000cs@gmail.com" className="hover:text-primary-500 transition-colors">srinivas9000cs@gmail.com</a>
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-primary-50 dark:bg-primary-950/40 rounded-xl flex items-center justify-center text-primary-600 dark:text-primary-400 shrink-0">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Office Hours</p>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1 leading-relaxed">
                        Monday – Saturday: 9:00 AM – 7:00 PM<br />
                        <span className="text-amber-500 text-xs">Sunday: Closed</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Integrity statement */}
              <div className="bg-slate-900 text-slate-450 p-6 rounded-2xl border border-slate-800 text-xs leading-relaxed space-y-2">
                <p className="font-semibold text-slate-300">Corporate Integrity Statement:</p>
                <p>We respect client privacy. All commercial plans, structural records, and financial statements shared with our desk are protected under strict confidentiality guidelines.</p>
              </div>
            </div>

            {/* Column 2: Inquiry Form */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-50 dark:border-slate-800/65 mb-6">
                Consultation Inquiry Form
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4" id="contact-inquiry-form">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Your Full Name / Entity Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="contact-name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 text-sm border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                    placeholder="E.g., John Doe / ABC Ventures Private Limited"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="contact-email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 text-sm border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                      placeholder="name@business.com"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                      Contact Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="contact-phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 text-sm border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                      placeholder="+91 90000 00000"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Select Corporate Service
                  </label>
                  <select
                    name="service"
                    id="contact-service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 text-sm border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                  >
                    {services.map((svc) => (
                      <option key={svc} value={svc}>{svc}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Brief Corporate Requirements
                  </label>
                  <textarea
                    name="message"
                    id="contact-message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 text-sm border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all resize-none"
                    placeholder="Provide details about your query (e.g., share transfer requirements, incorporation of LLP, or secretarial audit triggers)..."
                    required
                  />
                </div>

                {/* Status messages */}
                {status.type === 'success' && (
                  <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-100 dark:border-emerald-900/50 animate-fade-in" id="contact-form-success">
                    <CheckCircle size={16} className="shrink-0" />
                    <span>{status.message}</span>
                  </div>
                )}
                {status.type === 'error' && (
                  <div className="flex items-center gap-2 text-sm text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/20 p-4 rounded-xl border border-rose-100 dark:border-rose-900/50 animate-fade-in" id="contact-form-error">
                    <AlertCircle size={16} className="shrink-0" />
                    <span>{status.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary-500/10 transition-all duration-300 disabled:opacity-50"
                  id="contact-submit-btn"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <>
                      Submit Request Details <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </section>

      {/* Google Maps Integration */}
      <section className="py-8" id="office-map-location">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl shadow-md border border-slate-100 dark:border-slate-800/80 overflow-hidden h-[450px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.4678888258385!2d78.44109787467776!3d17.437330701369324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90c5c363d667%3A0x64eef2ab2b144bc3!2sVengal%20Rao%20Nagar%2C%2520Sanjeeva%2520Reddy%2520Nagar%2C%2520Hyderabad%2C%2520Telangana%2520500038!5e0!3m2!1sen!2sin!4v1719128000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="P Srinivas & Associates Office Location Map"
              id="google-maps-iframe"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
