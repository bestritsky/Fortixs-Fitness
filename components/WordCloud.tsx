
import React, { useEffect, useRef } from 'react';

const tags = [
  "Swimming", "Surfing", "Endurance", "Football", "Elasticity", 
  "Soccer", "Balance", "Bike", "Glute Arena", "Strength", 
  "Senior", "Volleyball", "Focus", "Flexibility", "Tennis", 
  "Power", "Baseball", "MMA", "Boxing"
];

const WordCloud: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const reveals = sectionRef.current?.querySelectorAll('.reveal');
    reveals?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <h2 className="text-sm font-bold tracking-widest text-[#B91C1C] uppercase mb-2">Performance Focus</h2>
          <p className="text-4xl font-extrabold text-white">Engineered for Excellence</p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 max-w-4xl mx-auto reveal reveal-delay-2">
          {tags.map((tag, idx) => {
            const sizes = ["text-lg", "text-xl", "text-2xl", "text-3xl", "text-4xl", "text-5xl"];
            const size = sizes[idx % sizes.length];
            const isRed = idx % 3 === 0;
            const isNavy = idx % 3 === 1;
            
            return (
              <span 
                key={idx}
                className={`
                  font-black uppercase transition-all duration-300 cursor-default hover:scale-110
                  ${size}
                  ${isRed ? 'text-[#B91C1C]' : isNavy ? 'text-white' : 'text-gray-600'}
                  opacity-80 hover:opacity-100
                `}
              >
                {tag}
              </span>
            );
          })}
        </div>
      </div>
      
      {/* Visual Line Decor */}
      <div className="mt-20 flex justify-center opacity-10 reveal">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white to-transparent"></div>
      </div>
    </section>
  );
};

export default WordCloud;
