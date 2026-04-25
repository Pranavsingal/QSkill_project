import React, { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

const Hero = () => {
  const [experience, setExperience] = useState('Working Professional - Technical Roles');

  const stats = [
    { text: "128% average hike", sub: "via our placement cell" },
    { text: "1.5 Lac+ learners", sub: "cracked top tech companies" },
    { text: "1,400+ alumni in MAANG", sub: "& 103 unicorn startups" },
  ];

  const radioOptions = [
    "Working Professional - Technical Roles",
    "Working Professional - Non Technical",
    "College Student - Final Year",
    "College Student - 1st to Pre-final Year",
    "Others"
  ];

  return (
    <div className="relative min-h-[700px] bg-[#1a1a1a] py-16 lg:py-24 overflow-hidden border-b border-gray-800">
      {/* Background Dotted Grid */}
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      ></div>
      
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-8 justify-between">
          
          {/* Left Side: Headlines & Stats */}
          <div className="flex-1 lg:max-w-xl">
            <p className="text-[#84c887] font-semibold text-[17px] mb-4">Restricted by opportunities?</p>
            <h1 className="text-[44px] sm:text-[56px] lg:text-[62px] font-bold text-white leading-[1.1] mb-12 tracking-tight">
              Get the tech career<br />you deserve. Faster.
            </h1>
            
            <div className="space-y-4">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex items-center gap-5 pb-5 border-b border-gray-800/60 relative group">
                  {/* Subtle hover glow lines on borders */}
                  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#f66c3b]/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
                  
                  <div className="w-6 h-6 rounded-full bg-[#84c887] flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-[#1a1a1a] stroke-[3]" />
                  </div>
                  <p className="text-[17px] text-gray-300 font-[400]">
                    <span className="font-[700] text-gray-200">{stat.text}</span> {stat.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Side: Glowing Form */}
          <div className="w-full lg:w-[480px] shrink-0">
            {/* The multi-layered glow box */}
            <div className="relative w-full rounded-[24px] bg-white p-[2px] shadow-[0_0_40px_rgba(255,255,255,0.1)]">
              {/* Outer stroke glow mimicking exact screenshot (cyan/orange subtle rim) */}
              <div className="absolute inset-0 rounded-[24px] bg-gradient-to-br from-cyan-400/30 via-transparent to-orange-400/30 opacity-50 blur-[2px]"></div>
              
              <div className="relative bg-white rounded-[22px] p-8 lg:p-10 w-full h-full">
                <h2 className="text-[#1a1a1a] text-[22px] font-bold mb-6">Let's find the right course for you</h2>
                
                <form className="space-y-5">
                  <div className="space-y-3">
                    <label className="text-[13px] font-semibold text-gray-600">Experience</label>
                    <div className="space-y-2.5">
                      {radioOptions.map((opt, i) => (
                        <label key={i} className="flex items-center gap-3 cursor-pointer group">
                          <input 
                            type="radio" 
                            name="experience" 
                            value={opt}
                            checked={experience === opt}
                            onChange={(e) => setExperience(e.target.value)}
                            className="w-4 h-4 text-[#f66c3b] bg-white border-gray-300 focus:ring-[#f66c3b]" 
                          />
                          <span className="text-[14px] text-gray-700 group-hover:text-gray-900">{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[13px] font-semibold text-gray-600">Select topic of interest</label>
                    <div className="relative">
                      <select className="w-full border border-gray-300 rounded-lg px-4 py-3 text-[14px] text-gray-500 appearance-none bg-white focus:outline-none focus:ring-1 focus:ring-[#f66c3b] focus:border-[#f66c3b]">
                        <option value="">Select your options/choices</option>
                        <option value="dsa">Data Structures</option>
                        <option value="wd">Web Development</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[13px] font-semibold text-gray-600">Name</label>
                    <input type="text" placeholder="Enter name" className="w-full border border-gray-300 rounded-lg px-4 py-3 text-[14px] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f66c3b] focus:border-[#f66c3b]" />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[13px] font-semibold text-gray-600">Phone Number</label>
                    <input type="tel" placeholder="Enter phone number" className="w-full border border-gray-300 rounded-lg px-4 py-3 text-[14px] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f66c3b] focus:border-[#f66c3b]" />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[13px] font-semibold text-gray-600">Email</label>
                    <input type="email" placeholder="Enter email" className="w-full border border-gray-300 rounded-lg px-4 py-3 text-[14px] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f66c3b] focus:border-[#f66c3b]" />
                  </div>

                  <div className="pt-2">
                    <button type="button" className="w-full bg-[#f66c3b] text-white font-bold text-[15px] py-3.5 rounded-lg hover:bg-[#eb5b29] transition-colors shadow-md">
                      Find your course
                    </button>
                    <p className="text-[9px] text-gray-400 mt-3 leading-tight text-center">
                      By continuing, I authorize Coding Ninjas to contact me with course updates & offers via Email/SMS/WhatsApp/Call. I have read and agree to <a href="#" className="underline">Privacy Policy</a> & <a href="#" className="underline">Terms of Use</a>.
                    </p>
                  </div>
                </form>

              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Hero;
