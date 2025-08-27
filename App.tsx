
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import Locations from './components/Locations';

export type Page = 'home' | 'locations';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [scrollToSection, setScrollToSection] = useState<string | null>(null);

  useEffect(() => {
    // This effect handles scrolling to a section after a page navigation might have occurred.
    if (scrollToSection) {
      // A brief timeout allows the new page content to render before we try to find the element.
      const timer = setTimeout(() => {
        const element = document.getElementById(scrollToSection);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        setScrollToSection(null); // Reset after attempting to scroll
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [currentPage, scrollToSection]);


  const handleNavigate = (page: Page, sectionId?: string) => {
    setCurrentPage(page);
    if (sectionId) {
      setScrollToSection(sectionId);
    }
  };
  
  const renderHomePage = () => (
    <>
      <section id="hero" className="text-center mb-16 md:mb-24">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
          Reliable Mechanics, <span className="text-cyan-400">Wherever You Roam.</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
          The Nomadic Wrench Network connects you with trusted, mobile mechanics for on-site repairs and maintenance, so you can get back on the road faster.
        </p>
      </section>

      <section id="contact">
        <ContactForm />
      </section>
    </>
  );

  return (
    <div className="bg-gray-900 min-h-screen text-white font-sans antialiased">
      <Header onNavigate={handleNavigate} />
      <main className="container mx-auto px-6 py-12 md:py-20">
        {currentPage === 'home' && renderHomePage()}
        {currentPage === 'locations' && <Locations />}
      </main>
      <Footer />
    </div>
  );
};

export default App;
