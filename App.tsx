
import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Products from './components/Products';
import Experience from './components/Experience';
import HowItWorks from './components/HowItWorks';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ProductPage from './pages/ProductPage';
import AboutPage from './pages/AboutPage';
import SolutionsPage from './pages/SolutionsPage';
import ContactPage from './pages/ContactPage';
import { PageType } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  const navigateTo = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'products':
        return <ProductPage />;
      case 'about':
        return <AboutPage />;
      case 'solutions':
        return <SolutionsPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return (
          <>
            <Hero onNavigate={navigateTo} />
            <Features />
            <Products onNavigate={navigateTo} />
            <Experience />
            <HowItWorks />
            <CTA />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-black text-neutral-50 selection:bg-emerald-500/30 selection:text-emerald-500">
      <Header currentPage={currentPage} onNavigate={navigateTo} />
      
      <main>
        {renderContent()}
      </main>

      <Footer />
    </div>
  );
};

export default App;
