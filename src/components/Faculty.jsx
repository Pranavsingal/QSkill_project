import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Faculty = () => {
  return (
    <div className="py-24 bg-[#111111] overflow-hidden relative border-t-[8px] border-[#f66c3b]">
      {/* Decorative large logo */}
      <div className="absolute -top-20 -right-20 text-[300px] text-white/5 font-bold pointer-events-none select-none">
        &lt;/&gt;
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[36px] font-[850] text-white tracking-tight leading-tight">
            Faculty that brings out the <span className="text-[#f66c3b]">best in you</span>
          </h2>
          <p className="mt-4 text-[18px] text-gray-400 font-medium">
            Learn directly from MAANG experts and leading industry veterans.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4 md:grid-cols-2">
          {['Ankush Singla', 'Parikh Jain', 'Nidhi Agarwal', 'Manisha Khattar'].map((name, idx) => (
            <div key={idx} className="bg-[#1a1a1a] rounded-2xl p-6 hover:bg-[#252525] transition-colors group cursor-pointer border border-[#333333]">
              <div className="w-[120px] h-[120px] bg-gray-800 rounded-full mx-auto mb-6 flex items-center justify-center overflow-hidden border-[3px] border-[#333333] group-hover:border-[#f66c3b] transition-colors shadow-2xl">
                 <img src={`https://i.pravatar.cc/150?u=${name}`} alt={name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
              </div>
              <h3 className="text-[20px] font-bold text-white text-center leading-none">{name}</h3>
              <p className="text-[14px] text-[#888888] font-semibold text-center mt-2 uppercase tracking-wide">Instructor</p>
              
              <div className="mt-6 pt-4 border-t border-[#333333] flex justify-center">
                <span className="flex items-center gap-1 text-[13px] text-[#f66c3b] font-bold">
                  View Profile <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 bg-[#1a1a1a] border border-[#333333] rounded-[32px] p-10 md:p-14 text-center">
          <h2 className="text-[28px] md:text-[36px] font-[850] text-white mb-8 tracking-tight">Your one stop destination to <br className="hidden md:block" />code, create & connect</h2>
          
          <div className="flex flex-wrap justify-center gap-4">
            <div className="px-6 py-3 rounded-full bg-[#333333] text-white font-bold hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all cursor-pointer">
              Industry Expert Session
            </div>
            <div className="px-6 py-3 rounded-full bg-[#f66c3b] text-white font-bold hover:bg-[#eb5b29] transition-all cursor-pointer shadow-[0_4px_14px_rgba(246,108,59,0.39)]">
              CXO Cafe
            </div>
            <div className="px-6 py-3 rounded-full bg-[#333333] text-white font-bold hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all cursor-pointer">
              Tech Conference
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faculty;
