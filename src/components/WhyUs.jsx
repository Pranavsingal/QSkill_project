import React from 'react';
import { ArrowUpRight, Download, User, Check, X, ShieldAlert, Award } from 'lucide-react';

const scrollToCourses = () => {
  const el = document.getElementById('courses');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const WhyUs = () => {
  return (
    <div className="bg-[#1a1a1a] border-t border-gray-800">

      {/* Overview Stat Title */}
      <div className="text-center pt-24 pb-16 cursor-default group">
        <h2 className="text-[36px] md:text-[56px] font-black text-[#4d4d4d] group-hover:text-white transition-colors duration-700 tracking-tight leading-[1.1]">
          10 years of<br />
          <span className="text-gray-700 group-hover:text-gray-400 transition-colors duration-700">transforming<br />tech careers</span>
        </h2>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 pb-20 relative">
        {/* Subtle grid bg */}
        <div
          className="absolute inset-0 z-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        ></div>

        <div className="relative z-10 flex flex-col items-center">

          {/* Vertical Stacked Stats with continuous line */}
          <div className="w-full max-w-lg mb-20 text-center relative py-12">

            {/* The subtle vertical connecting line */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-gray-800 to-transparent"></div>

            <div className="flex flex-col items-center group relative z-10 mb-20 cursor-default">
              <div className="w-10 h-10 bg-[#333333] group-hover:bg-[#7445c2] border border-gray-700 group-hover:border-transparent rounded-lg flex items-center justify-center mb-5 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-purple-900/40">
                <Download className="w-5 h-5 text-gray-500 group-hover:text-white stroke-[2.5] transition-colors duration-500" />
              </div>
              <h3 className="text-[32px] font-bold text-[#4d4d4d] mb-1 tracking-tight group-hover:text-white transition-colors duration-500">1.5 Lac+ learners</h3>
              <p className="text-[14px] text-gray-600 font-medium group-hover:text-gray-400 transition-colors duration-500">cracked dream roles at top tech companies</p>
            </div>

            <div className="flex flex-col items-center group relative z-10 mb-20">
              <div className="w-8 h-8 bg-[#333333] border border-gray-700 rounded flex items-center justify-center mb-5">
                <User className="w-3.5 h-3.5 text-gray-400 stroke-[3]" />
              </div>
              <h3 className="text-[32px] font-bold text-[#4d4d4d] mb-1 tracking-tight group-hover:text-white transition-colors duration-500">1,400 Alumni in MAANG</h3>
              <p className="text-[14px] text-gray-600 font-medium group-hover:text-gray-500 transition-colors duration-500">& more in 103/111 Unicorns</p>
            </div>

            <div className="flex flex-col items-center group relative z-10 mb-20">
              <div className="w-8 h-8 bg-[#333333] border border-gray-700 rounded flex items-center justify-center mb-5">
                <span className="text-gray-400 font-bold text-sm">₹</span>
              </div>
              <h3 className="text-[32px] font-bold text-[#4d4d4d] mb-1 tracking-tight group-hover:text-white transition-colors duration-500">1 Cr+ highest CTC</h3>
              <p className="text-[14px] text-gray-600 font-medium group-hover:text-gray-500 transition-colors duration-500">after completing the course</p>
            </div>

            <div className="flex flex-col items-center group relative z-10">
              <div className="w-8 h-8 bg-[#333333] border border-gray-700 rounded flex items-center justify-center mb-5">
                <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 stroke-[3]" />
              </div>
              <h3 className="text-[32px] font-bold text-[#4d4d4d] mb-1 tracking-tight group-hover:text-white transition-colors duration-500">128% average hike</h3>
              <p className="text-[14px] text-gray-600 font-medium group-hover:text-gray-500 transition-colors duration-500">via our placement cell</p>
            </div>

            <div className="mt-16 text-center">
              <button onClick={scrollToCourses} className="bg-[#f66c3b] text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md hover:bg-[#eb5b29] active:scale-95 transition-all inline-flex items-center gap-2 ">
                Explore offerings <ChevronDownIcon />
              </button>
            </div>
          </div>

          {/* WHY US Outline text */}
          <div className="mb-12 w-full text-center tracking-[0.2em]">
            <span className="text-[64px] md:text-[90px] font-black" style={{ WebkitTextStroke: '1.5px #333', color: 'transparent' }}>
              WHY US
            </span>
          </div>

          {/* Interactive Widget Box */}
          <div className="w-full max-w-[850px] flex flex-col md:flex-row gap-6 mx-auto mb-20">
            {/* Left Dark Card Video placeholder */}
            <div className="w-full md:w-1/2 rounded-[20px] bg-[#1a1a1a] border border-[#333333] p-5 relative min-h-[300px] flex items-end">
              <div className="absolute inset-0 rounded-[20px] overflow-hidden opacity-40">
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400&h=300" className="w-full h-full object-cover" alt="video thumb" />
              </div>
              <div className="absolute top-4 right-4 bg-black/50 p-1.5 rounded-full">
                <span className="text-white text-xs px-2 font-bold cursor-pointer">+</span>
              </div>
              <div className="absolute top-4 left-4 bg-black/50 p-1.5 rounded text-white text-[10px] font-bold">
                1.5x
              </div>
              <div className="relative z-10 w-full bg-black/60 backdrop-blur-sm border border-[#333333] rounded-xl p-4">
                <div className="text-[#f66c3b] text-[15px] font-bold mb-0.5">Ankush Singla</div>
                <div className="text-gray-400 text-[11px] font-medium">Co - Founder at Coding Ninjas | Stanford</div>
              </div>
            </div>

            {/* Right List Features */}
            <div className="w-full md:w-1/2 flex flex-col justify-between py-1 space-y-4">

              <div className="bg-[#111111] border border-[#222222] rounded-[16px] p-5 flex items-center gap-4 hover:border-gray-700 transition-colors cursor-pointer">
                <div className="bg-[#10b981]/20 p-2 rounded-lg text-[#10b981] flex-shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div className="text-[#e0e0e0] text-[15px] font-bold">Fastest 1:1 doubt support</div>
              </div>

              <div className="bg-[#111111] border border-[#222222] rounded-[16px] p-5 flex items-center gap-4 hover:border-gray-700 transition-colors cursor-pointer">
                <div className="bg-[#8b5cf6]/20 p-2 rounded-lg text-[#8b5cf6] flex-shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-[#e0e0e0] text-[15px] font-bold">Stanford/MAANG faculty</div>
              </div>

              <div className="bg-[#111111] border border-[#222222] rounded-[16px] p-5 flex items-center gap-4 hover:border-gray-700 transition-colors cursor-pointer">
                <div className="bg-[#f66c3b]/20 p-2 rounded-lg text-[#f66c3b] flex-shrink-0">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
                <div className="text-[#e0e0e0] text-[15px] font-bold">Placement assistance</div>
              </div>

            </div>
          </div>

          {/* "The Coding Ninjas advantage" Table */}
          <div className="w-full max-w-[850px] mx-auto text-center mt-12 mb-10">
            <h3 className="text-[#3b82f6] text-[16px] font-bold mb-8">The Coding Ninjas advantage</h3>

            <div className="bg-transparent border border-[#333333] rounded-[24px] overflow-hidden text-left mb-8 shadow-2xl">
              <table className="w-full text-sm">
                <thead className="border-b border-[#333333]">
                  <tr>
                    <th className="py-5 px-6 font-medium text-gray-500 w-1/2"></th>
                    <th className="py-5 px-6 text-center border-l border-[#333333] border-b-2 border-b-[#f66c3b] relative">
                      <div className="flex justify-center mb-1">
                        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center -translate-y-[6px]">
                          <span className="text-[#f66c3b] text-[12px] font-black tracking-tighter">C</span>
                        </div>
                      </div>
                    </th>
                    <th className="py-5 px-6 text-center font-bold text-[12px] text-gray-300 border-l border-[#333333]">Free resources</th>
                    <th className="py-5 px-6 text-center font-bold text-[12px] text-gray-300 border-l border-[#333333]">Other courses</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#333333]">
                  {[
                    "Structured + problem solving based",
                    "Fastest 1:1 doubt support",
                    "Integrated prep platform",
                    "Profiles highlighted on Naukri"
                  ].map((feature, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors">
                      <td className="py-5 px-6 text-[#e0e0e0] font-semibold text-[13px]">{feature}</td>
                      <td className="py-5 px-6 text-center border-l border-[#333333]">
                        <div className="w-[18px] h-[18px] rounded-full bg-[#a3e635] flex items-center justify-center mx-auto shadow-[0_0_8px_rgba(163,230,53,0.2)]">
                          <Check className="w-3 h-3 text-[#1a1a1a] stroke-[4]" />
                        </div>
                      </td>
                      <td className="py-5 px-6 text-center border-l border-[#333333]">
                        <X className="w-4 h-4 text-gray-500 mx-auto stroke-[2]" />
                      </td>
                      <td className="py-5 px-6 text-center border-l border-[#333333]">
                        {i === 0 ? <Check className="w-4 h-4 text-gray-500 mx-auto stroke-[2]" /> : <X className="w-4 h-4 text-gray-500 mx-auto stroke-[2]" />}
                      </td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-t-[#333333] hover:bg-white/5 transition-colors">
                    <td className="py-5 px-6 flex items-center gap-2">
                      <div className="w-[22px] h-[22px] bg-white rounded-full flex items-center justify-center">
                        <span className="text-[#f66c3b] font-black text-[12px] tracking-tighter">C</span>
                      </div>
                      <span className="text-white font-[700] tracking-tight text-[15px]">coding<span className="font-[400] text-gray-400">ninjas</span></span>
                    </td>
                    <td colSpan="3" className="py-5 px-6 border-l border-[#333333]">
                      <span className="text-[#ec4899] font-[600] text-[11px] text-right block w-full">Your dream role, faster and with confidence! ⚡</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-5 px-6 text-white font-[700] text-[14px]">Others</td>
                    <td colSpan="3" className="py-5 px-6 border-l border-[#333333]">
                      <span className="text-gray-500 font-[500] text-[11px] text-right block w-full">Average role, under-confident</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <button onClick={scrollToCourses} className="bg-[#f66c3b] text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md hover:bg-[#eb5b29] active:scale-95 transition-all inline-flex items-center gap-2">
              Explore offerings <ChevronDownIcon />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

// Helper chevron icon
const ChevronDownIcon = () => (
  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default WhyUs;
