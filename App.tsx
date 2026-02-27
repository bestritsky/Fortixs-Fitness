
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import SBRSection from './components/SBRSection';
import WordCloud from './components/WordCloud';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import AssessmentModal from './components/AssessmentModal';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [modalConfig, setModalConfig] = useState<{ isOpen: boolean; title?: string; description?: string }>({
    isOpen: false
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openModal = (title?: string, description?: string) => {
    setModalConfig({ isOpen: true, title, description });
  };
  const closeModal = () => setModalConfig({ ...modalConfig, isOpen: false });

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Header isScrolled={isScrolled} onOpenAssessment={() => openModal()} />
      <main className="flex-grow">
        <Hero onOpenAssessment={() => openModal()} />
        <Features onOpenAssessment={() => openModal()} />
        <SBRSection />
        <WordCloud />
        <Pricing onOpenAssessment={(title, desc) => openModal(title, desc)} />
      </main>
      <Footer />
      <AssessmentModal 
        isOpen={modalConfig.isOpen} 
        onClose={closeModal} 
        title={modalConfig.title}
        description={modalConfig.description}
      />
    </div>
  );
};

export default App;
