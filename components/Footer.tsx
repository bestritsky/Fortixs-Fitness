
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-black text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-16">
          {/* Column 1: Info */}
          <div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Body Strengthening and Specialized Personal Training at the heart of Danbury. Experience the SBR Challenge System today.
            </p>
            <div className="space-y-4">
              <div className="flex items-center group">
                <div className="bg-[#B91C1C] p-3 rounded-lg mr-4 group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs uppercase text-gray-500 font-bold tracking-widest">Lead Trainer</p>
                  <p className="font-bold text-lg">Peter Isaac</p>
                </div>
              </div>
              <a href="tel:2243929230" className="flex items-center group">
                <div className="bg-[#B91C1C] p-3 rounded-lg mr-4 group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs uppercase text-gray-500 font-bold tracking-widest">Call or Text</p>
                  <p className="font-bold text-lg">(224)-392-9230</p>
                </div>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:pl-12">
            <h4 className="text-xl font-bold mb-8 relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-[#B91C1C]">Navigation</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#programs" className="text-gray-400 hover:text-white transition-colors">Programs</a></li>
              <li><a href="#sbr-system" className="text-gray-400 hover:text-white transition-colors">SBR Challenge System</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Glute Arena</a></li>
            </ul>
          </div>

          {/* Column 3: Location */}
          <div>
            <h4 className="text-xl font-bold mb-8 relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-[#B91C1C]">Location</h4>
            <p className="text-gray-400 mb-6 font-semibold">
              S.E.T GYM 47 West Street,<br />Lower Level, Danbury, CT 06810
            </p>
            <div className="rounded-2xl overflow-hidden shadow-2xl h-48 border-2 border-white/10 group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2994.567890123456!2d-73.4567890123456!3d41.39456789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e7e6f123456789%3A0x1234567890abcdef!2s47%20West%20St%2C%20Danbury%2C%20CT%2006810!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
          <p>© 2026 FORTIXS Fitness Center. All Rights Reserved.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span className="flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Open Now
            </span>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
