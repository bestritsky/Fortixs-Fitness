
import React, { useState } from 'react';

interface HeaderProps {
  isScrolled: boolean;
  onOpenAssessment: () => void;
}

const Header: React.FC<HeaderProps> = ({ isScrolled, onOpenAssessment }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center">
          <img 
            src="https://images2.imgbox.com/5a/6d/GwmPxn8X_o.png" 
            alt="FORTIXS Fitness Center" 
            className="h-36 w-auto"
          />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#programs" className={`font-semibold transition-colors ${isScrolled ? 'text-white hover:text-[#B91C1C]' : 'text-white hover:text-gray-200'}`}>Programs</a>
          <a href="#sbr-system" className={`font-semibold transition-colors ${isScrolled ? 'text-white hover:text-[#B91C1C]' : 'text-white hover:text-gray-200'}`}>SBR System</a>
          <a href="#pricing" className={`font-semibold transition-colors ${isScrolled ? 'text-white hover:text-[#B91C1C]' : 'text-white hover:text-gray-200'}`}>Pricing</a>
          <a href="#contact" className={`font-semibold transition-colors ${isScrolled ? 'text-white hover:text-[#B91C1C]' : 'text-white hover:text-gray-200'}`}>Contact</a>
          <button 
            onClick={onOpenAssessment}
            className="bg-[#1E3A8A] text-white px-6 py-2 rounded-full font-bold hover:bg-[#B91C1C] transition-all transform hover:scale-105"
          >
            Call Now
          </button>
        </nav>

        {/* Mobile menu button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 transition-colors ${isScrolled ? 'text-white hover:text-[#B91C1C]' : 'text-white hover:text-gray-200'}`}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-black border-t border-white/10 p-4 space-y-4 shadow-lg animate-fade-in-down">
          <a href="#programs" onClick={() => setIsOpen(false)} className="block font-semibold text-white px-4 py-2 hover:bg-neutral-900 rounded">Programs</a>
          <a href="#sbr-system" onClick={() => setIsOpen(false)} className="block font-semibold text-white px-4 py-2 hover:bg-neutral-900 rounded">SBR System</a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="block font-semibold text-white px-4 py-2 hover:bg-neutral-900 rounded">Pricing</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block font-semibold text-white px-4 py-2 hover:bg-neutral-900 rounded">Contact</a>
          <button 
            onClick={() => {
              setIsOpen(false);
              onOpenAssessment();
            }}
            className="block w-full text-center bg-[#1E3A8A] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#B91C1C] transition-all"
          >
            Call Now
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
