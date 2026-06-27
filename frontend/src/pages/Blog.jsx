import React, { useState, useEffect } from 'react';
import { Calendar, User, Clock, ArrowRight, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { API_URL } from '../config';

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBlog, setSelectedBlog] = useState(null);

  // Client-side fallback blog posts in case of backend disconnection
  const fallbackBlogs = [
    {
      id: 1,
      title: "Understanding MCA V3 Portal and Key Changes for Indian Companies",
      summary: "The Ministry of Corporate Affairs (MCA) launched the Version 3 portal. Learn about key filing updates, LLP forms, and how to navigate the new system without delays.",
      content: "The Ministry of Corporate Affairs (MCA) has been transitionally migrating forms from Version 2 to Version 3 of the MCA portal. V3 brings major updates including web-based forms, enhanced security with digital signature verification, and streamlined processes for incorporation. However, directors and company secretaries must note that registration of DSCs and professional credentials must be updated properly. Important compliance filings like AOC-4 and MGT-7 are set to see portal changes. Keeping your systems compliant ahead of deadlines is key to avoiding penalties.",
      category: "MCA Updates",
      author: "CS P. Srinivas",
      date: "June 18, 2026",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "ROC Annual Compliance Calendar FY 2025-26: Crucial Deadlines",
      summary: "A comprehensive checklist of all Registrar of Companies (ROC) filing deadlines, including annual returns, financial disclosures, and board resolution timelines.",
      content: "Every registered private limited company and LLP in India must comply with annual filing regulations. Key forms such as ADT-1 (Appointment of Auditor), AOC-4 (Financial Statements), and MGT-7 (Annual Return) have strict timelines. Under Section 137 of the Companies Act, 2013, AOC-4 must be filed within 30 days of the AGM. MGT-7 must follow within 60 days. Missing these deadlines attracts a penalty of Rs. 100 per day. Ensure your board meetings and audits are completed on schedule.",
      category: "ROC Compliance",
      author: "CS P. Srinivas",
      date: "May 25, 2026",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "Significance of Secretarial Audit for Large and Medium Enterprises",
      summary: "Under Section 204 of the Companies Act 2013, secretarial audits are mandatory for specified companies. Learn about applicability and scope.",
      content: "A Secretarial Audit is a mechanism to check compliance with the provisions of various laws, rules, regulations, and guidelines. In India, under Section 204(1) of the Companies Act, 2013, every listed company and public company having paid-up share capital of Rs. 50 crore or more, or turnover of Rs. 250 crore or more, must undergo a secretarial audit. This audit helps protect directors from liability, safeguards investor interests, and ensures robust corporate governance.",
      category: "Corporate Governance",
      author: "CS P. Srinivas",
      date: "April 10, 2026",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "FEMA Compliances for Foreign Direct Investment (FDI) in Indian Startups",
      summary: "A starter guide on reporting FDI, filing SMF (Single Master Form) via FIRMS portal, and maintaining RBI compliance for inbound capital.",
      content: "Startups receiving foreign investment must strictly follow the Foreign Exchange Management Act (FEMA) guidelines. All foreign investments must be reported on the FIRMS portal using the Single Master Form (SMF) within 30 days of issuing shares. Failure to do so can result in hefty compounding fees by the RBI. In addition, valuations must be certified by a Chartered Accountant or Registered Valuer.",
      category: "FEMA & FDI",
      author: "CS P. Srinivas",
      date: "March 15, 2026",
      readTime: "7 min read"
    }
  ];

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(`${API_URL}/api/blogs`);
        const resData = await response.json();
        if (response.ok && resData.success) {
          setBlogs(resData.data);
        } else {
          setBlogs(fallbackBlogs);
        }
      } catch (err) {
        setBlogs(fallbackBlogs);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div className="mesh-bg min-h-screen pt-24 pb-16" id="blog-page-container">
      {/* Page Header */}
      <section className="py-12 border-b border-slate-100 dark:border-slate-800 bg-white/40 dark:bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest block mb-2">Compliance Knowledge Hub</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white" id="blog-header-title">
            Corporate Law & ROC Compliance Updates
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto">
            Stay informed with the latest updates from the MCA, RBI notifications, FEMA rules, and corporate governance practices in India.
          </p>
        </div>
      </section>

      {/* Blogs Feed */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center items-center py-24">
              <span className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {blogs.map((blog) => (
                <div 
                  key={blog.id} 
                  className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-800/80 overflow-hidden flex flex-col justify-between transition-all duration-300 group"
                >
                  <div className="p-6 md:p-8">
                    {/* Meta info */}
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-450 dark:text-slate-400 mb-4">
                      <span className="px-2.5 py-1 bg-primary-50 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400 rounded-md font-semibold">
                        {blog.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={13} /> {blog.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={13} /> {blog.readTime}
                      </span>
                    </div>

                    <h2 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-snug">
                      {blog.title}
                    </h2>
                    
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {blog.summary}
                    </p>
                  </div>

                  <div className="px-6 md:px-8 pb-6 pt-4 border-t border-slate-50 dark:border-slate-800/60 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs text-slate-450 dark:text-slate-400 font-semibold">
                      <User size={14} /> By {blog.author}
                    </span>
                    <button
                      onClick={() => setSelectedBlog(blog)}
                      className="text-xs font-bold text-primary-600 dark:text-primary-400 flex items-center gap-1 group-hover:gap-2 transition-all"
                      id={`read-blog-btn-${blog.id}`}
                    >
                      Read Full Article <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Blog Details Modal */}
      <AnimatePresence>
        {selectedBlog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBlog(null)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden relative z-10 max-h-[85vh] flex flex-col"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedBlog(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 z-20 transition-colors"
                aria-label="Close article"
                id="close-blog-detail-modal"
              >
                <X size={18} />
              </button>

              {/* Scrollable details */}
              <div className="p-6 md:p-8 overflow-y-auto">
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mb-4 mt-2">
                  <span className="px-2.5 py-1 bg-primary-50 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400 rounded-md font-semibold">
                    {selectedBlog.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={13} /> {selectedBlog.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={13} /> {selectedBlog.readTime}
                  </span>
                </div>

                <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-6 leading-snug">
                  {selectedBlog.title}
                </h2>

                <div className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed space-y-4 pr-1">
                  <p className="font-semibold text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border-l-4 border-primary-500">
                    {selectedBlog.summary}
                  </p>
                  <p className="whitespace-pre-line pt-2">
                    {selectedBlog.content}
                  </p>
                  <p className="whitespace-pre-line pt-2">
                    We advise all companies to audit their filing dates regularly. The current MCA Version 3 interface updates can introduce temporary portal synchronization issues. Therefore, uploading records well in advance of the deadline acts as a safety margin for corporate secretaries.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-600/10 text-primary-600 flex items-center justify-center font-bold text-sm">
                    CS
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Written by {selectedBlog.author}</p>
                    <p className="text-xs text-slate-400">Company Secretary | P Srinivas & Associates</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
