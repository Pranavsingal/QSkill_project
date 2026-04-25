import React from 'react';

const Press = () => {
  return (
    <div className="w-full font-sans">
      
      {/* 1. In Spotlight section (Screenshot 5) */}
      <div className="bg-[#fff8f5] py-24 border-b border-[#ffe4d6]">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8 text-center">
           
           <h2 className="text-[16px] font-extrabold text-[#f66c3b] mb-12 uppercase tracking-wide flex items-center justify-center gap-2">
             <span className="w-2 h-2 rounded-full bg-[#f66c3b]"></span> Coding Ninjas in spotlight
           </h2>
           
           <div className="flex flex-col lg:flex-row gap-6 mx-auto justify-center max-w-[1000px]">
             
             {/* Main TEDx Card */}
             <div className="bg-white rounded-[20px] shadow-sm border border-[#ffe4d6] overflow-hidden flex flex-col md:flex-row w-full lg:w-[45%] hover:shadow-md transition-shadow">
               <div className="w-full md:w-1/2 relative bg-[#d32f2f] min-h-[140px] flex items-center justify-center">
                 <span className="text-white font-black text-3xl">TEDx</span>
                 <div className="absolute inset-0 bg-red-800 mix-blend-multiply opacity-20"></div>
                 <div className="absolute bottom-4 mx-auto bg-white text-[10px] px-3 py-1.5 rounded-full font-bold shadow-sm flex items-center gap-1 cursor-pointer">
                   <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-[#d32f2f] border-b-[4px] border-b-transparent"></div> Play video
                 </div>
               </div>
               <div className="w-full md:w-1/2 p-6 flex flex-col justify-center text-left">
                 <h4 className="text-[14px] font-bold text-gray-900 leading-[1.3] mb-2">Demand & Supply, Tiers</h4>
                 <p className="text-[12px] text-gray-500 font-medium">Ankush Singla | TEDxNMCCE</p>
               </div>
             </div>
             
             {/* Right side multi-press grid */}
             <div className="bg-white rounded-[20px] shadow-sm border border-[#ffe4d6] w-full lg:w-[55%] p-6 grid grid-cols-2 gap-x-6 gap-y-8">
                
                <div className="text-left border-r border-[#ffe4d6] pr-6 border-b pb-6">
                  <div className="text-blue-500 font-black text-sm italic mb-3">CNBCTV18</div>
                  <p className="text-[11px] text-gray-500 font-medium leading-relaxed">Coding Ninjas announces first buyback of ₹15 Cr. Employees...</p>
                </div>
                
                <div className="text-left border-b border-[#ffe4d6] pb-6">
                  <div className="text-blue-800 font-black text-sm uppercase mb-3">Hindustan Times</div>
                  <p className="text-[11px] text-gray-500 font-medium leading-relaxed">Coding skills to supplement foreign working knowledge for engineering...</p>
                </div>

                <div className="text-left border-r border-[#ffe4d6] pr-6">
                  <div className="text-gray-900 font-black text-sm uppercase font-serif italic mb-3">The Economic Times</div>
                  <p className="text-[11px] text-gray-500 font-medium leading-relaxed">Coding Ninjas partners with Chandigarh University to introduce...</p>
                </div>

                <div className="text-left">
                  <div className="text-[#004f2d] font-black text-sm uppercase mb-3 bg-[#e6f4ea] inline-block px-1">Moneycontrol</div>
                  <p className="text-[11px] text-gray-500 font-medium leading-relaxed">Edtech firm Coding Ninjas records 20% jump in revenue to ₹15...</p>
                </div>

             </div>

           </div>

        </div>
      </div>

      {/* 2. NSDC Certificate Section */}
      <div className="bg-white py-24">
        <div className="max-w-[700px] mx-auto px-4">
           
           <div className="bg-white rounded-[20px] border border-gray-200 shadow-[0_10px_40px_rgba(0,0,0,0.04)] p-8 flex flex-col md:flex-row items-center gap-8">
             
             <div className="w-full md:w-[40%] bg-blue-50/50 p-2 border border-blue-100 rounded-lg">
                <img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=300&h=200" className="w-full object-cover border border-gray-200 shadow-sm" alt="certificate mockup" />
             </div>
             
             <div className="w-full md:w-[60%]">
               <h3 className="text-[18px] md:text-[22px] font-bold text-gray-900 leading-[1.3]">
                 We are an approved training partner of NSDC under their scheme for market led fee-based services.
               </h3>
             </div>

           </div>

        </div>
      </div>

    </div>
  );
};

export default Press;
