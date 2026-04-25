import React from 'react';
import { PlayCircle, ShieldIcon, HelpCircle } from 'lucide-react';

const LearningModel = () => {
  return (
    <div className="w-full font-sans">
      
      {/* 1. 3-stage learning model (Screenshot 3) */}
      <div className="bg-white py-24 border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
           <h2 className="text-[28px] font-bold text-gray-900 mb-16 flex items-center gap-2">
             <span className="text-blue-600">🚀</span> A 3-stage learning model to turn you into a Coding Ninja
           </h2>
           
           <div className="flex flex-col lg:flex-row items-center gap-12">
              
              {/* Left Side steps */}
              <div className="w-full lg:w-1/2 space-y-10 relative">
                 {/* Vertical line connecting steps */}
                 <div className="absolute top-8 left-3 w-0.5 h-[60%] bg-gray-200"></div>

                 <div className="flex gap-4 relative">
                   <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-xs flex-shrink-0 z-10 border-4 border-white shadow-sm mt-1">1</div>
                   <div>
                     <h4 className="text-[18px] font-bold text-gray-900 mb-2">Learn</h4>
                     <p className="text-[14px] text-gray-600 font-medium leading-relaxed">Experience seamless learning with problem-solving modules, leaderboard and rewards.</p>
                   </div>
                 </div>

                 <div className="flex gap-4 relative">
                   <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 font-bold flex items-center justify-center text-xs flex-shrink-0 z-10 border-4 border-white shadow-sm mt-1">2</div>
                   <div>
                     <h4 className="text-[18px] font-bold text-gray-900 mb-2">Doubt</h4>
                     <p className="text-[14px] text-gray-600 font-medium leading-relaxed">Pace your skill level and make your final projects & get hired in your dream company.</p>
                   </div>
                 </div>

                 <div className="flex gap-4 relative">
                   <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 font-bold flex items-center justify-center text-xs flex-shrink-0 z-10 border-4 border-white shadow-sm mt-1">3</div>
                   <div>
                     <h4 className="text-[18px] font-bold text-gray-900 mb-2">Practice</h4>
                     <p className="text-[14px] text-gray-600 font-medium leading-relaxed">Stand out to recruiters, showcase ratings, get feedback and inner-view insights.</p>
                   </div>
                 </div>

              </div>

              {/* Right Side Image/App interface mockup */}
              <div className="w-full lg:w-1/2 bg-[#f8fafc] rounded-2xl border border-gray-200 p-8 relative shadow-lg">
                 <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600&h=400" className="w-full h-auto rounded-xl shadow-xl border border-gray-100" />
                 
                 {/* Decorative Floating Modals */}
                 <div className="absolute -left-6 top-1/4 bg-white p-3 rounded-lg shadow-xl border border-gray-100 flex items-center gap-3">
                   <div className="w-8 h-8 bg-blue-100 rounded text-blue-600 flex items-center justify-center"><PlayCircle className="w-4 h-4 text-[#f66c3b]" /></div>
                   <div><p className="text-[10px] text-gray-500 font-bold uppercase">Mock interview</p><p className="text-xs font-bold text-gray-900">Score: 92/100</p></div>
                 </div>
              </div>

           </div>
        </div>
      </div>

      {/* 2. Doubts Section (Screenshot 4) */}
      <div className="bg-[#1a1a1a] py-24 relative overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#ffffff_1px,transparent_1px),linear-gradient(90deg,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        <div className="max-w-[1200px] mx-auto px-4 lg:px-8 relative z-10">
          <div className="flex border-b border-gray-800 pb-24">
            <div className="w-full lg:w-2/3 pr-8 border-r border-gray-800">
              <h2 className="text-[28px] font-bold text-white mb-8 flex items-center gap-2">
                 <HelpCircle className="w-6 h-6 text-gray-400" /> Always available when you get stuck
              </h2>
              
              <div className="space-y-10">
                <h3 className="text-[36px] md:text-[44px] font-[800] text-[#333333] tracking-tight leading-[1.1]">
                  Resolve doubts any time through chat, voice notes or calling.
                </h3>
                <h3 className="text-[36px] md:text-[44px] font-[800] text-[#4d4d4d] tracking-tight leading-[1.1]">
                  500+ dedicated Teaching Assistants to resolve your doubts quickly
                </h3>
                <h3 className="text-[36px] md:text-[44px] font-[800] text-[#f66c3b] tracking-tight leading-[1.1]">
                  5/5 rating for 90% doubt resolutions
                </h3>
              </div>
            </div>
            
            <div className="hidden lg:block w-1/3"></div>
          </div>
        </div>
      </div>

      {/* 3. Mentorship Sessions Grid (Screenshot 4 Bottom) */}
      <div className="bg-white py-24 border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
          
          <div className="mb-24">
            <h2 className="text-[16px] font-extrabold text-orange-600 mb-2 uppercase tracking-wide flex items-center gap-2">
               <span className="text-orange-500">🧑‍🏫</span> 1:1 Mentorship sessions
            </h2>
            <p className="text-[14px] text-gray-500 font-medium mb-10">Personalised guidance to prepare you for your interview needs</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="bg-[#fafafa] border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                 <div className="h-[120px] bg-white rounded-lg border border-gray-100 mb-6 w-full flex items-center justify-center p-4">
                    <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=200&h=100" className="object-cover rounded opacity-80 mix-blend-multiply" />
                 </div>
                 <h4 className="text-[16px] font-bold text-gray-900 mb-2">Mock interview</h4>
                 <p className="text-[13px] text-gray-500 leading-relaxed font-medium">Ace coding assessments and technical challenges. Gain real-time problem solving and algorithmic thinking.</p>
               </div>
               
               <div className="bg-[#fafafa] border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                 <div className="h-[120px] bg-white rounded-lg border border-gray-100 mb-6 w-full flex items-center justify-center p-4">
                    <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=200&h=100" className="object-cover rounded opacity-80 mix-blend-multiply" />
                 </div>
                 <h4 className="text-[16px] font-bold text-gray-900 mb-2">Profile review</h4>
                 <p className="text-[13px] text-gray-500 leading-relaxed font-medium">Get your profile & resume reviewed by industry leaders. Focus on different aspects of your job search.</p>
               </div>

               <div className="bg-[#fafafa] border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                 <div className="h-[120px] bg-white rounded-lg border border-gray-100 mb-6 w-full flex items-center justify-center p-4">
                    <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=200&h=100" className="object-cover rounded opacity-80 mix-blend-multiply" />
                 </div>
                 <h4 className="text-[16px] font-bold text-gray-900 mb-2">Project guidance</h4>
                 <p className="text-[13px] text-gray-500 leading-relaxed font-medium">Career counselling with industry experts. Get assistance on how to build real-time projects.</p>
               </div>
               
               {/* Learn by doing stretches across 2 columns */}
               <div className="md:col-span-2 bg-gradient-to-br from-orange-50 to-white border border-orange-100 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 justify-between hover:shadow-lg transition-shadow">
                 <div className="flex-1">
                   <h4 className="text-[20px] font-bold text-gray-800 mb-2 flex items-center gap-2">🔥 Learn by doing</h4>
                   <p className="text-[14px] text-gray-600 font-medium max-w-sm">Interesting projects to help you standout to recruiters.</p>
                 </div>
                 <div className="grid grid-cols-2 gap-2 w-[180px]">
                    <div className="w-20 h-20 bg-teal-100 rounded-xl border border-teal-200 opacity-80"></div>
                    <div className="w-20 h-20 bg-blue-100 rounded-xl border border-blue-200 opacity-80"></div>
                    <div className="w-20 h-20 bg-purple-100 rounded-xl border border-purple-200 opacity-80"></div>
                    <div className="w-20 h-20 bg-indigo-100 rounded-xl border border-indigo-200 opacity-80"></div>
                 </div>
               </div>
            </div>
          </div>

          <div className="mt-20">
            <h2 className="text-[16px] font-extrabold text-blue-600 mb-10 uppercase tracking-wide flex items-center gap-2">
               Your one stop destination to code, create & connect
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               <div className="bg-white border flex flex-col justify-between border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                 <div>
                   <h3 className="text-[24px] font-black italic tracking-tighter text-black mb-4">10X</h3>
                   <p className="text-[15px] font-bold text-gray-800 mb-6 leading-tight">Unlock learning, career opportunities & success from The 10X</p>
                 </div>
                 <div className="flex flex-wrap gap-2">
                   <span className="text-[10px] font-bold text-gray-500 border border-gray-200 px-2.5 py-1 rounded-md">Industry expert Sessions</span>
                   <span className="text-[10px] font-bold text-gray-500 border border-gray-200 px-2.5 py-1 rounded-md">1:1 Mock</span>
                 </div>
               </div>

               <div className="bg-white border flex flex-col justify-between border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow relative overflow-hidden">
                 <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-orange-50 to-transparent"></div>
                 <div className="relative z-10 w-2/3">
                   <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center mb-4"><ShieldIcon className="w-4 h-4" /></div>
                   <p className="text-[15px] font-bold text-gray-800 mb-2 leading-tight">Learn from CXOs, founders & more</p>
                   <p className="text-[12px] text-gray-500 font-medium">Exclusive insights from industry leaders</p>
                 </div>
               </div>

               <div className="bg-white border flex flex-col justify-between border-gray-200 rounded-2xl p-0 overflow-hidden hover:shadow-lg transition-shadow">
                 <div className="h-[140px] w-full bg-gray-100 relative">
                   <img src="https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&q=80&w=400&h=200" className="w-full h-full object-cover opacity-80" />
                   <div className="absolute top-4 left-4 bg-white rounded px-2 py-0.5 text-[10px] font-bold text-[#f66c3b]">Hackathons</div>
                 </div>
                 <div className="p-5 flex items-center justify-between">
                   <div>
                     <p className="text-[14px] font-bold text-gray-800 mb-1 leading-tight">Hands on workshops</p>
                     <p className="text-[11px] text-gray-500 font-medium">Learn from the best in the industry</p>
                   </div>
                 </div>
               </div>

            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default LearningModel;
