import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

const scrollToCourses = () => {
  const el = document.getElementById('courses');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const Testimonials = () => {
  return (
    <div className="w-full">
      {/* 1. Alumni Ribbon Section */}
      <div className="bg-white py-16 text-center border-t border-gray-100">
        <h3 className="text-[20px] font-bold text-gray-900 mb-8 flex justify-center items-center gap-3">
          Our Alumni at top tech companies 
          <span className="text-[12px] text-[#f66c3b] font-bold border border-[#f66c3b] px-3 py-1 rounded-full cursor-pointer hover:bg-orange-50 transition-colors flex items-center gap-1">
            <DownloadIcon /> Download placement report
          </span>
        </h3>
        
        {/* Simple placeholder for the infinite scroll of logos */}
        <div className="max-w-[1000px] mx-auto overflow-hidden relative">
          <div className="flex justify-between items-center px-4">
             <div className="flex flex-col items-center">
               <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Citibank_Logo.svg/200px-Citibank_Logo.svg.png" className="w-16 h-8 object-contain mb-2 opacity-80" />
               <img src="https://i.pravatar.cc/100?img=11" className="w-8 h-8 rounded-full border border-gray-200" />
             </div>
             <div className="flex flex-col items-center">
               <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Optum_logo.svg/200px-Optum_logo.svg.png" className="w-16 h-8 object-contain mb-2 opacity-80" />
               <img src="https://i.pravatar.cc/100?img=12" className="w-8 h-8 rounded-full border border-gray-200" />
             </div>
             <div className="flex flex-col items-center">
               <span className="text-[22px] font-black tracking-tighter text-black w-16 text-center mb-2">Uber</span>
               <img src="https://i.pravatar.cc/100?img=13" className="w-8 h-8 rounded-full border border-gray-200" />
             </div>
             <div className="flex flex-col items-center">
               <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/200px-Microsoft_logo.svg.png" className="w-20 h-8 object-contain mb-2 opacity-80" />
               <img src="https://i.pravatar.cc/100?img=14" className="w-8 h-8 rounded-full border border-gray-200" />
             </div>
             <div className="flex flex-col items-center">
               <span className="text-[18px] font-black tracking-tighter text-[#c50f1f] w-16 text-center mb-2">Pinterest</span>
               <img src="https://i.pravatar.cc/100?img=15" className="w-8 h-8 rounded-full border border-gray-200" />
             </div>
             <div className="flex flex-col items-center">
               <span className="text-[16px] font-black tracking-tighter text-blue-800 w-16 text-center mb-2">media.net</span>
               <img src="https://i.pravatar.cc/100?img=9" className="w-8 h-8 rounded-full border border-gray-200" />
             </div>
          </div>
        </div>
      </div>

      {/* 2. The Dark Testimonials Section (Screenshot 3) */}
      <div className="bg-[#1a1a1a] border-t-2 border-[#1a1a1a] relative">
        <div className="absolute top-0 bottom-0 left-[20px] md:left-[100px] w-[1px] bg-gradient-to-b from-[#f66c3b] via-[#f66c3b] to-transparent"></div>
        <div className="max-w-[1200px] mx-auto px-4 md:px-[120px] py-24 relative z-10">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-10">
            <h2 className="text-[32px] md:text-[36px] font-bold text-white tracking-tight leading-[1.1]">Stories from people like you</h2>
            <a href="#" className="text-[#eb5b29] font-bold text-[14px] flex items-center gap-1 hover:underline">Read all success stories <ArrowUpRightIcon /></a>
          </div>

          <div className="flex flex-wrap gap-2 mb-12">
            {["Non-CS to Tech", "Service to product", "Tier 2/3 colleges", "Job bootcamp", "Upskilling & Career"].map(pill => (
              <button key={pill} className="text-[12px] font-semibold text-gray-400 border border-gray-700 rounded-full px-4 py-1.5 hover:text-white hover:border-white transition-colors">
                {pill}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
             {/* Testimonial Card 1 */}
             <div className="bg-[#222222] border border-[#333] rounded-[16px] p-6 relative pt-12">
               <img src="https://i.pravatar.cc/100?img=20" className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full border-[3px] border-[#222] shadow-lg" />
               <h4 className="text-white text-[15px] font-bold text-center mb-0.5">Pushpesh</h4>
               <p className="text-gray-500 text-[11px] font-semibold text-center mb-5 uppercase tracking-wide">Full Stack Developer</p>
               <p className="text-[#cccccc] text-[13px] text-center leading-relaxed font-medium mb-10 line-clamp-4">
                 I was appreciated in my job, thanks to Coding Ninjas. Their lessons help me excel in projects & I demonstrated my quality, giving me doubts and optimization skills!
               </p>
               
               <div className="flex items-center justify-between text-[11px] font-bold mt-auto pt-4 border-t border-[#333]">
                 <div><span className="text-gray-500 block mb-1">From</span><span className="text-white bg-black px-2 py-0.5 rounded border border-[#333]">Coding Ninjas</span></div>
                 <ArrowRight className="w-3 h-3 text-gray-500 mx-2" />
                 <div><span className="text-gray-500 block mb-1">Target</span><span className="text-white text-right block">Cognizant & Private Ltd.</span></div>
               </div>
             </div>

             {/* Testimonial Card 2 */}
             <div className="bg-[#222222] border border-[#333] rounded-[16px] p-6 relative pt-12">
               <img src="https://i.pravatar.cc/100?img=21" className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full border-[3px] border-[#222] shadow-lg" />
               <h4 className="text-white text-[15px] font-bold text-center mb-0.5">Shobhit Lloyeka</h4>
               <p className="text-gray-500 text-[11px] font-semibold text-center mb-5 uppercase tracking-wide">SDE 1</p>
               <p className="text-[#cccccc] text-[13px] text-center leading-relaxed font-medium mb-10 line-clamp-4">
                 I have a steep learning curve in studies, and quick learning due to lack of support. It was lucky that I joined Coding Ninjas. Quick 1-on-1 and supportive community, best decision ever.
               </p>
               
               <div className="flex items-center justify-between text-[11px] font-bold mt-auto pt-4 border-t border-[#333]">
                 <div><span className="text-gray-500 block mb-1">From</span><span className="text-white bg-black px-2 py-0.5 rounded border border-[#333]">Coding Ninjas</span></div>
                 <ArrowRight className="w-3 h-3 text-gray-500 mx-2" />
                 <div><span className="text-gray-500 block mb-1">Target</span><span className="text-white text-right block">WorkXtra | Caffeinations</span></div>
               </div>
             </div>

             {/* Testimonial Card 3 */}
             <div className="bg-[#222222] border border-[#333] rounded-[16px] p-6 relative pt-12">
               <img src="https://i.pravatar.cc/100?img=22" className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full border-[3px] border-[#222] shadow-lg" />
               <h4 className="text-white text-[15px] font-bold text-center mb-0.5">Swayam Chaudhary</h4>
               <p className="text-gray-500 text-[11px] font-semibold text-center mb-5 uppercase tracking-wide">SDE 2</p>
               <p className="text-[#cccccc] text-[13px] text-center leading-relaxed font-medium mb-10 line-clamp-4">
                 Coding Ninjas exceeded my college experience. After the course, I transition from a non-coder to a PPO intern & confident coder, tackling leetcode tests and placement interviews inside my TV.
               </p>
               
               <div className="flex items-center justify-between text-[11px] font-bold mt-auto pt-4 border-t border-[#333]">
                 <div><span className="text-gray-500 block mb-1">From</span><span className="text-white bg-black px-2 py-0.5 rounded border border-[#333]">Coding Ninjas</span></div>
                 <ArrowRight className="w-3 h-3 text-gray-500 mx-2" />
                 <div><span className="text-gray-500 block mb-1">Target</span><span className="text-red-500 text-right block uppercase bg-white px-1 font-black rounded-sm tracking-tighter">Zomato</span></div>
               </div>
             </div>
          </div>

          <div className="text-center mb-20">
            <button className="bg-[#f66c3b] text-white px-6 py-2.5 rounded-full text-[14px] font-bold shadow-md hover:bg-[#eb5b29] active:scale-95 transition-all inline-flex items-center gap-2" onClick={scrollToCourses}>
               Explore offerings <ChevronDownIcon />
            </button>
          </div>

          {/* Trust Seals */}
          <div className="border-t border-[#333] pt-12 flex flex-col items-center">
            <h4 className="text-white font-bold text-[14px] mb-3 leading-tight">Trusted by learners</h4>
            <p className="text-gray-500 text-[12px] font-medium mb-8">1,50,000+ Coding Ninjas placed from 1,100+ companies & 4,400+ colleges working in top product companies</p>
            
            <div className="flex gap-8 items-center cursor-default">
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-white text-[12px] font-bold">f</div>
                <div>
                   <div className="text-white font-bold text-[14px] leading-tight mb-0.5 flex items-center gap-1">4.9+ <Star className="w-3 h-3 fill-white" /></div>
                   <div className="text-gray-500 text-[10px] font-bold">700+ reviews</div>
                </div>
              </div>
              <div className="w-[1px] h-8 bg-[#333]"></div>
              <div className="flex items-center gap-2">
                <div className="bg-white rounded-full w-8 h-8 flex items-center justify-center text-black text-[14px] font-black">G</div>
                <div>
                   <div className="text-white font-bold text-[14px] leading-tight mb-0.5 flex items-center gap-1">4.7+ <Star className="w-3 h-3 fill-white" /></div>
                   <div className="text-gray-500 text-[10px] font-bold">2,600+ reviews</div>
                </div>
              </div>
              <div className="w-[1px] h-8 bg-[#333]"></div>
              <div className="flex items-center gap-2">
                <div className="bg-teal-700 rounded w-8 h-8 flex items-center justify-center text-white text-[14px] font-black">C</div>
                <div>
                   <div className="text-white font-bold text-[14px] leading-tight mb-0.5 flex items-center gap-1">4.8+ <Star className="w-3 h-3 fill-white" /></div>
                   <div className="text-gray-500 text-[10px] font-bold">Course Report</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

// Helper chevron
const ChevronDownIcon = () => (
  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const ArrowUpRightIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
);
const DownloadIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

export default Testimonials;
