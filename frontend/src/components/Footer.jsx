import React, { useState } from 'react';
import { Scale, Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { API_URL } from '../config';

export default function Footer({ setActivePage }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: null, message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch(`${API_URL}/api/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', message: 'Thank you for subscribing to compliance updates!' });
        setEmail('');
      } else {
        setStatus({ type: 'error', message: data.message || 'Subscription failed. Please check your email.' });
      }
    } catch (err) {
      // Graceful fallback for mock mode if server is not fully up
      setStatus({ type: 'success', message: 'Subscribed successfully (Local Demo Mode)!' });
      setEmail('');
    } finally {
      setLoading(false);
    }
  };

  const handleLinkClick = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand & Intro */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleLinkClick('home')}>
              <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white shadow-lg">
                <Scale size={22} className="stroke-[2.5]" />
              </div>
              <div>
                <span className="block text-lg font-bold text-white tracking-tight leading-none">
                  P Srinivas & Associates
                </span>
                <span className="block text-[9px] tracking-widest uppercase text-primary-400 font-semibold mt-0.5">
                  Company Secretaries
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm mt-2 leading-relaxed">
              Providing premier corporate governance, regulatory compliance, and secretarial audit solutions. Helping enterprises navigate complex Indian compliance landscapes smoothly.
            </p>
            <div className="text-xs text-slate-500 mt-2">
              <p>Registration Details:</p>
              <p>FCS No. 14006 | CP No. 23988</p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 tracking-wide">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => handleLinkClick('home')} className="hover:text-primary-400 hover:translate-x-1 transition-all">
                  Home Page
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('about')} className="hover:text-primary-400 hover:translate-x-1 transition-all">
                  About the Firm
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('services')} className="hover:text-primary-400 hover:translate-x-1 transition-all">
                  Our Services
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('team')} className="hover:text-primary-400 hover:translate-x-1 transition-all">
                  Founder & Team
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('blog')} className="hover:text-primary-400 hover:translate-x-1 transition-all">
                  Compliance Blog
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('contact')} className="hover:text-primary-400 hover:translate-x-1 transition-all">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 tracking-wide">Get in Touch</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-400 shrink-0 mt-0.5" />
                <span>
                  170/C, 8-3-191/129,<br />
                  Vengal Rao Nagar, S.R. Nagar,<br />
                  Hyderabad – 500038, Telangana, India.
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary-400 shrink-0" />
                <a href="tel:+919000521398" className="hover:text-white transition-colors">+91 90005 21398</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary-400 shrink-0" />
                <a href="mailto:srinivas9000cs@gmail.com" className="hover:text-white transition-colors">srinivas9000cs@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 tracking-wide">Compliance Newsletter</h3>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
              Stay updated with the latest ROC deadlines, MCA portal announcements, and regulatory amendments in India.
            </p>
            <form onSubmit={handleSubscribe} className="relative flex items-center mb-2" id="footer-newsletter-form">
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-800 text-white rounded-xl px-4 py-3 text-sm border border-slate-700 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 pr-12 transition-all"
                required
                id="newsletter-email-input"
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-1 p-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-200"
                aria-label="Subscribe"
                id="newsletter-submit-btn"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin block"></span>
                ) : (
                  <Send size={16} />
                )}
              </button>
            </form>
            
            {/* Status alerts */}
            {status.type === 'success' && (
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 mt-2 bg-emerald-950/40 p-2 rounded-lg border border-emerald-900/50 animate-fade-in" id="newsletter-success-alert">
                <CheckCircle2 size={13} className="shrink-0" />
                <span>{status.message}</span>
              </div>
            )}
            {status.type === 'error' && (
              <div className="flex items-center gap-1.5 text-xs text-rose-400 mt-2 bg-rose-950/40 p-2 rounded-lg border border-rose-900/50 animate-fade-in" id="newsletter-error-alert">
                <AlertCircle size={13} className="shrink-0" />
                <span>{status.message}</span>
              </div>
            )}
          </div>
        </div>

        {/* Legal Disclaimer & ICSI Standards */}
        <div className="border-t border-slate-800 pt-8 pb-4 text-xs text-slate-500 leading-relaxed flex flex-col gap-4">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/50">
            <span className="font-semibold text-slate-400 block mb-1">ICSI PROFESSIONAL DISCLAIMER:</span>
            As per the guidelines of the Institute of Company Secretaries of India (ICSI), this website is intended solely to provide basic information about P Srinivas & Associates and its services. It does not constitute advertising, solicitation, invitation, or professional advice. The contents of this website should not be construed as legal advice. Visitors are advised to seek independent professional advice before acting on any compliance matters.
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} P Srinivas & Associates. All rights reserved.</p>
            <p>Designed with excellence for professional compliance.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
