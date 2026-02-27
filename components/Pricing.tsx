
import React, { useEffect, useRef } from 'react';

const pricingData = [
  {
    category: "Individual Training",
    subtitle: "1 Person",
    plans: [
      { pack: "1 Session", perPerson: "$100", total: "$100" },
      { pack: "4-Pack", perPerson: "$95", total: "$380" },
      { pack: "8-Pack", perPerson: "$85", total: "$680" },
      { pack: "12-Pack", perPerson: "$80", total: "$960", popular: true },
    ]
  },
  {
    category: "Couples Training",
    subtitle: "2 People — Per Person",
    plans: [
      { pack: "1 Session", perPerson: "$60", total: "$60" },
      { pack: "4-Pack", perPerson: "$55", total: "$220" },
      { pack: "8-Pack", perPerson: "$50", total: "$400" },
      { pack: "12-Pack", perPerson: "$45", total: "$540", popular: true },
    ]
  },
  {
    category: "Small Group Training",
    subtitle: "3+ People — Per Person",
    plans: [
      { pack: "1 Session", perPerson: "$50", total: "$50" },
      { pack: "4-Pack", perPerson: "$45", total: "$180" },
      { pack: "8-Pack", perPerson: "$40", total: "$320" },
      { pack: "12-Pack", perPerson: "$35", total: "$420", popular: true },
    ]
  }
];

interface PricingProps {
  onOpenAssessment: (title?: string, description?: string) => void;
}

const Pricing: React.FC<PricingProps> = ({ onOpenAssessment }) => {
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
    <section id="pricing" ref={sectionRef} className="py-24 bg-black relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#B91C1C]/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#1E3A8A]/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 reveal">
          <h2 className="text-sm font-bold tracking-widest text-[#B91C1C] uppercase mb-2">Investment</h2>
          <p className="text-4xl md:text-5xl font-extrabold text-white mb-4">Training Packages</p>
          <div className="w-24 h-1 bg-[#B91C1C] mx-auto mb-8"></div>
          
          <div className="inline-flex items-center bg-neutral-900 border border-[#B91C1C]/30 px-6 py-3 rounded-2xl shadow-xl animate-pulse">
            <span className="text-2xl mr-3">🏆</span>
            <p className="text-white font-bold">
              NEW CLIENT SPECIAL — <span className="text-[#B91C1C]">20% OFF</span> — First 6 Months
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pricingData.map((group, groupIdx) => (
            <div 
              key={groupIdx} 
              className={`reveal reveal-delay-${groupIdx + 1} bg-neutral-950 border border-white/5 rounded-3xl overflow-hidden flex flex-col shadow-2xl hover:border-[#B91C1C]/30 transition-all duration-500`}
            >
              <div className="p-8 border-b border-white/5 bg-neutral-900/50">
                <h3 className="text-2xl font-bold text-white mb-1 uppercase tracking-tight">{group.category}</h3>
                <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">{group.subtitle}</p>
              </div>
              
              <div className="flex-grow p-6 space-y-3">
                {group.plans.map((plan, planIdx) => (
                  <div 
                    key={planIdx} 
                    className={`flex items-center justify-between p-4 rounded-2xl transition-all duration-300 group ${
                      plan.popular ? 'bg-[#B91C1C]/10 border border-[#B91C1C]/20' : 'bg-white/5 border border-transparent hover:bg-white/10'
                    }`}
                  >
                    <div>
                      <p className="text-white font-bold">{plan.pack}</p>
                      <p className="text-xs text-gray-500 uppercase tracking-tighter">Total: {plan.total}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-black text-white transition-colors duration-300 group-hover:text-[#B91C1C]">{plan.perPerson}</p>
                      <p className="text-[10px] text-gray-500 uppercase">Per Person</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Waiting List Section */}
        <div className="mt-16 reveal reveal-delay-4">
          <div className="bg-[#1E3A8A] p-10 md:p-12 rounded-[2.5rem] relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between group transition-all duration-500">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-2xl group-hover:bg-white/10 transition-all"></div>
            
            <div className="relative z-10 text-center md:text-left md:w-2/3 mb-8 md:mb-0">
              <h4 className="text-3xl md:text-4xl font-black text-white mb-4 uppercase italic tracking-tighter">
                Looking for a training partner?
              </h4>
              <p className="text-blue-100 text-lg leading-relaxed">
                Contact Us — we'll match you with the right partner and <span className="text-white font-extrabold underline decoration-[#B91C1C] decoration-4 underline-offset-4">lower your price!</span>
              </p>
            </div>
            <div className="relative z-10 flex-shrink-0">
              <button 
                onClick={() => onOpenAssessment("Contact Us", "Reach out to find your perfect training partner and lock in your special rate.")}
                className="bg-[#B91C1C] text-white px-10 py-5 rounded-2xl font-black text-lg uppercase tracking-tight transition-all shadow-xl hover:bg-red-600 transform hover:scale-105 active:scale-95"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
