import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BackToTop from './components/BackToTop';
import ConsultationModal from './components/ConsultationModal';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Team from './pages/Team';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [consultationOpen, setConsultationOpen] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} setConsultationOpen={setConsultationOpen} />;
      case 'about':
        return <About setActivePage={setActivePage} />;
      case 'services':
        return <Services setConsultationOpen={setConsultationOpen} />;
      case 'team':
        return <Team setConsultationOpen={setConsultationOpen} />;
      case 'blog':
        return <Blog />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setActivePage={setActivePage} setConsultationOpen={setConsultationOpen} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-primary-500 selection:text-white dark:bg-navy-950 dark:text-slate-100 transition-colors duration-300">
      {/* Navigation */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        setConsultationOpen={setConsultationOpen} 
      />

      {/* Main Page Content */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer setActivePage={setActivePage} />

      {/* Floating Helpers */}
      <FloatingWhatsApp />
      <BackToTop />

      {/* Consultation Overlay */}
      <ConsultationModal 
        isOpen={consultationOpen} 
        onClose={() => setConsultationOpen(false)} 
      />
    </div>
  );
}
