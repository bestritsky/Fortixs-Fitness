
import React, { useEffect, useRef } from 'react';

const programData = [
  {
    title: "Specialized Personal Training",
    description: "One-on-one sessions tailored to your unique physiology and athletic goals.",
    icon: (
      <svg className="w-8 h-8 text-[#B91C1C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    )
  },
  {
    title: "Small Group Classes",
    description: "Single, couples, and small group training (5-6 ppl) for motivation and efficiency.",
    icon: (
      <svg className="w-8 h-8 text-[#B91C1C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )
  },
  {
    title: "Senior Citizens Program",
    description: "Dedicated strengthening program designed to improve longevity and mobility.",
    icon: (
      <svg className="w-8 h-8 text-[#B91C1C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    )
  },
  {
    title: "15+ Specialty Programs",
    description: "Expert coaching in Boxing, Baseball, Tennis, Golf, MMA, and more.",
    icon: (
      <svg className="w-8 h-8 text-[#B91C1C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    )
  }
];

interface FeaturesProps {
  onOpenAssessment: () => void;
}

const Features: React.FC<FeaturesProps> = ({ onOpenAssessment }) => {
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
    <section id="programs" ref={sectionRef} className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <h2 className="text-sm font-bold tracking-widest text-[#B91C1C] uppercase mb-2">Our Offerings</h2>
          <p className="text-4xl md:text-5xl font-extrabold text-white">Specialized Training for Everyone</p>
          <div className="w-24 h-1 bg-[#B91C1C] mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programData.map((item, idx) => (
            <div 
              key={idx} 
              className={`reveal reveal-delay-${(idx % 4) + 1} group p-8 rounded-2xl bg-neutral-900 border border-white/5 hover:bg-neutral-800 hover:shadow-2xl hover:shadow-[#B91C1C]/10 transition-all duration-300 transform hover:-translate-y-2`}
            >
              <div className="mb-6 inline-block p-4 bg-neutral-800 rounded-xl shadow-sm group-hover:bg-[#B91C1C] group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 bg-[#1E3A8A] rounded-3xl text-white flex flex-col md:flex-row items-center justify-between shadow-2xl overflow-hidden relative reveal">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10 text-center md:text-left md:w-2/3">
            <h3 className="text-3xl font-bold mb-4">Ready to start your journey?</h3>
            <p className="text-blue-100 text-lg">We offer a <span className="text-white font-extrabold underline decoration-[#B91C1C] decoration-4">Free Initial Assessment</span> to help identify your specific needs and goals.</p>
          </div>
          <div className="relative z-10 mt-8 md:mt-0">
            <button 
              onClick={onOpenAssessment}
              className="bg-[#B91C1C] text-white px-8 py-4 rounded-xl font-bold hover:bg-red-600 transition-all shadow-lg transform active:scale-95"
            >
              Claim Free Assessment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
