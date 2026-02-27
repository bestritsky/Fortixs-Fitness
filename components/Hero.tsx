
import React, { useState, useEffect } from 'react';

interface HeroProps {
  onOpenAssessment: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenAssessment }) => {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900 pt-40 lg:pt-48">
      {/* Parallax Background Image */}
      <div 
        className="absolute inset-0 z-0 scale-110"
        style={{ 
          transform: `translateY(${offsetY * 0.4}px)`,
          transition: 'transform 0.1s linear'
        }}
      >
        <img 
          src="https://images2.imgbox.com/47/ac/fk3zhLAq_o.jpeg" 
          alt="FORTIXS Fitness Hero" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center lg:text-left w-full">
        <div className="lg:w-2/3">
          <div className="animate-[fadeIn_0.8s_ease-out_forwards]">
            <span className="inline-block bg-[#B91C1C] text-xs font-bold px-3 py-1 rounded-full tracking-widest uppercase mb-4 animate-bounce">
              Official SBR Training Facility
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 animate-[fadeInUp_1s_ease-out_forwards]">
            Body <span className="text-[#B91C1C]">Strengthening</span> & Specialized Personal Training
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl animate-[fadeInUp_1.2s_ease-out_forwards]">
            Achieve your elite performance goals with our unique <span className="text-white font-bold">SBR Challenge System</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-[fadeInUp_1.4s_ease-out_forwards]">
            <button 
              onClick={onOpenAssessment}
              className="bg-[#B91C1C] hover:bg-red-800 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-red-900/20 transform hover:-translate-y-1"
            >
              Get Your Free Assessment
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
