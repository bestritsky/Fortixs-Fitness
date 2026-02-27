
import React, { useEffect, useRef } from 'react';

const SBRSection: React.FC = () => {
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
    <section id="sbr-system" ref={sectionRef} className="py-24 bg-neutral-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 reveal">
            <div className="relative">
              <div className="absolute -inset-4 bg-[#B91C1C]/10 rounded-2xl rotate-3"></div>
              <img 
                src="https://images2.imgbox.com/1b/88/C60TkZOn_o.png" 
                alt="SBR System Training" 
                className="relative rounded-2xl shadow-2xl object-cover w-full h-[600px]"
              />
              <div className="absolute bottom-8 right-8 bg-neutral-900 p-6 rounded-xl shadow-xl max-w-xs animate-pulse border border-white/5">
                <p className="text-[#B91C1C] font-bold text-sm uppercase tracking-widest mb-1">Exclusive System</p>
                <p className="text-white font-semibold italic text-lg leading-snug">"The most effective resistance progressive training in the Danbury area."</p>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-sm font-bold tracking-widest text-[#B91C1C] uppercase mb-2 reveal">Innovation</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-8 reveal">The SBR Challenge System</h3>
            <p className="text-xl text-gray-400 leading-relaxed mb-8 reveal reveal-delay-1">
              Resistance Training on the <span className="font-bold text-[#B91C1C]">SBR Challenge System</span> is our core differentiator. Unlike traditional weights, SBR utilizes adaptive resistance to optimize muscle engagement throughout every movement.
            </p>
            
            <ul className="space-y-6">
              {[
                { title: "Dynamic Elastic Resistance", desc: "Builds explosive power and core stability simultaneously." },
                { title: "Sports-Specific Motion", desc: "Mimics real-world movements for Baseball, Golf, and MMA." },
                { title: "Glute Arena Protocol", desc: "Targeted lower-body development for unmatched athleticism." }
              ].map((item, idx) => (
                <li key={idx} className={`flex items-start reveal reveal-delay-${idx + 1}`}>
                  <div className="flex-shrink-0 bg-[#B91C1C] rounded-full p-1 mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-white">{item.title}</h4>
                    <p className="text-gray-400">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-12 flex items-center space-x-6 reveal reveal-delay-3">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/${i+20}/100/100`} 
                    className="w-12 h-12 rounded-full border-2 border-neutral-800 shadow-md"
                    alt="Success story"
                  />
                ))}
              </div>
              <p className="text-gray-400 font-medium">Join <span className="font-bold text-white">500+ athletes</span> who transformed their game.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SBRSection;
