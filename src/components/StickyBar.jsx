import React, { useState, useEffect } from 'react';

const StickyBar = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show the sticky bar only after scrolling past the hero section
  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar after scrolling down 600px
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className={`fixed bottom-0 left-0 w-full z-50 transition-transform duration-500 will-change-transform ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="bg-white border-t-2 border-gray-100 shadow-[0_-15px_40px_rgba(0,0,0,0.08)] py-3">
        <div className="w-full flex-col md:flex-row flex items-center justify-center mx-auto px-4">
          
          {/* Left Block */}
          <div className="flex items-center justify-center">
            <div className="flex items-center">
              <h3 className="font-[800] text-[15px] text-[#1c212a] leading-[1.2] w-[90px] pr-2">Job<br/>Bootcamp</h3>
              
              <div className="h-10 w-[1px] bg-[#e5e7eb] mx-4 shrink-0"></div>
              
              <div className="flex flex-col pl-1 pr-6">
                <span className="text-[13.5px] font-bold text-[#1c212a]">For College Students</span>
                <span className="text-[11px] text-[#6b7280] font-medium leading-[1.3] mt-0.5 whitespace-nowrap">Placement Assistance. No IT background<br/>req.</span>
              </div>
              
              <button className="bg-[#111111] text-white px-5 py-2.5 rounded-md text-[13px] font-bold hover:bg-black transition-colors leading-[1.2] shadow-sm shrink-0">
                Explore job<br/>bootcamp
              </button>
            </div>
          </div>

          {/* Center Divider */}
          <div className="hidden md:block w-[1px] h-[40px] bg-[#e5e7eb] mx-8 shrink-0"></div>

          {/* Right Block */}
          <div className="flex items-center justify-center">
            <div className="flex items-center">
              <h3 className="font-[800] text-[15px] text-[#1c212a] leading-[1.2] w-[130px] pr-2 shrink-0">1:1<br/>Certifications</h3>
              
              <div className="h-10 w-[1px] bg-[#e5e7eb] mx-4 shrink-0"></div>
              
              <div className="flex flex-col pl-1 pr-6">
                <span className="text-[13.5px] font-bold text-[#1c212a] whitespace-nowrap">For Working Professionals</span>
                <span className="text-[11px] text-[#6b7280] font-medium leading-[1.3] mt-0.5 whitespace-nowrap">Programs via IBM & IITs</span>
              </div>
              
              <button className="bg-[#f66c3b] text-white px-5 py-2.5 rounded-md text-[13px] font-bold hover:bg-[#eb5b29] transition-colors leading-[1.2] shadow-sm shrink-0">
                Explore IIT<br/>Certifications
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StickyBar;
