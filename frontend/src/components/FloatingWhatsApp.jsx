import React, { useState, useEffect } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);
  const phoneNumber = "919000521398"; // Founder's phone number
  const message = encodeURIComponent("Hello P Srinivas & Associates, I would like to enquire about your corporate compliance and secretarial services.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  useEffect(() => {
    // Show the tooltip invitation after 4 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="mb-3 max-w-xs bg-white dark:bg-slate-900 shadow-2xl rounded-2xl p-4 border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-100 text-sm relative"
          >
            <button 
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="Close tooltip"
              id="whatsapp-close-btn"
            >
              <X size={14} />
            </button>
            <p className="font-semibold text-primary-600 dark:text-primary-400 mb-1 flex items-center gap-1.5">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              Online Compliance Desk
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-300 pr-4">
              Need quick compliance support or registration assistance? Chat with us now.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              id="whatsapp-chat-link"
            >
              Start WhatsApp Chat →
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:shadow-emerald-500/20 transition-shadow duration-300"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
        id="whatsapp-floating-btn"
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436.002 9.858-4.419 9.86-9.86.001-2.636-1.024-5.113-2.884-6.978C16.587 1.902 14.113.882 11.48.882c-5.443 0-9.863 4.42-9.865 9.864 0 1.702.451 3.361 1.309 4.815L1.874 20.8l5.35-1.402c-1.61.956-3.2 1.453-4.81 1.453-.007 0-.014 0-.022 0zm13.11-8.324c-.292-.146-1.73-.854-1.997-.951-.267-.099-.462-.147-.657.146-.195.293-.755.951-.925 1.146-.17.195-.34.22-.633.073-.292-.146-1.235-.455-2.352-1.453-.87-.775-1.457-1.733-1.628-2.026-.17-.293-.018-.452.129-.597.132-.13.292-.341.439-.512.146-.17.195-.293.292-.488.098-.195.049-.366-.025-.512-.073-.146-.657-1.585-.9-2.17-.236-.57-.497-.492-.682-.502-.176-.009-.378-.011-.58-.011-.202 0-.531.076-.809.378-.278.302-1.062 1.037-1.062 2.529 0 1.492 1.087 2.93 1.237 3.125.15.195 2.138 3.262 5.178 4.568.723.311 1.288.497 1.728.637.728.231 1.39.198 1.912.12.583-.087 1.73-.707 1.973-1.39.244-.683.244-1.268.171-1.39-.074-.122-.269-.195-.561-.341z"/>
        </svg>
      </motion.a>
    </div>
  );
}
