import React from 'react';
import { Phone, Mail, ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="font-sans">
      
      {/* 1. Dark Brown Section */}
      <div className="bg-[#241b16] py-16 text-[#e0e0e0]">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
           
           <div className="flex flex-col md:flex-row justify-between gap-12 border-b border-[#3b312b] pb-12 mb-8">
              
              {/* Left Column: Logo & Contact */}
              <div className="w-full md:w-[35%]">
                <div className="flex flex-shrink-0 items-center gap-2 mb-6 cursor-pointer">
                  {/* Footer specific logo */}
                  <div className="w-7 h-7 bg-white rounded-md relative flex items-center justify-center overflow-hidden">
                    <div className="absolute top-0 w-full h-1/2 bg-[#f66c3b]"></div>
                    <div className="w-2.5 h-1 bg-[#241b16] absolute top-[7px] right-1.5 rounded-sm"></div>
                    <div className="w-2.5 h-1 bg-[#241b16] absolute top-[7px] left-1.5 rounded-sm"></div>
                  </div>
                  <span className="text-[20px] font-bold tracking-tight text-white">coding<span className="font-normal text-[#a69d98]">ninjas</span></span>
                </div>
                
                <h4 className="text-[12px] font-bold text-white mb-4 uppercase tracking-wider">Contact us</h4>
                <div className="space-y-3 text-[13px] font-medium text-[#c0b6b0]">
                  <a href="tel:1800-123-3598" className="flex items-center gap-2 hover:text-[#f66c3b] transition-colors"><Phone className="w-4 h-4 text-[#f66c3b]" /> 1800-123-3598</a>
                  <a href="mailto:contact@codingninjas.com" className="flex items-center gap-2 hover:text-[#f66c3b] transition-colors"><Mail className="w-4 h-4 text-[#f66c3b]" /> contact@codingninjas.com</a>
                </div>

                <div className="mt-10">
                  <h4 className="text-[12px] font-bold text-white mb-4 uppercase tracking-wider">Our offerings</h4>
                  <div className="flex flex-col gap-2">
                     <span className="bg-gradient-to-r from-[#f66c3b]/10 to-[#f66c3b]/5 border border-[#f66c3b]/20 text-[#f66c3b] px-3 py-1.5 rounded-md text-[11px] font-bold inline-block w-fit">coding<span className="font-normal">ninjas</span> <span className="text-[10px] bg-[#f66c3b] text-white px-1 py-0.5 rounded ml-1 uppercase">Job bootcamp</span></span>
                     <span className="bg-[#1a1a1a]/50 border border-gray-700 text-gray-300 px-3 py-1.5 rounded-md text-[11px] font-bold inline-block w-fit">code<span className="text-orange-500 text-xs">360</span></span>
                  </div>
                </div>
              </div>

              {/* Right Columns Grid */}
              <div className="w-full md:w-[65%] grid grid-cols-2 md:grid-cols-3 gap-8">
                 
                 <div>
                   <h4 className="text-white font-bold mb-5 text-[14px]">Coding Ninjas</h4>
                   <ul className="space-y-4 text-[12px] font-medium text-[#c0b6b0]">
                     <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Privacy policy</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Terms & conditions</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Pricing & refund policy</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Bug bounty</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Review</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Press release</a></li>
                   </ul>
                 </div>
                 
                 <div>
                   <h4 className="text-white font-bold mb-5 text-[14px]">Products</h4>
                   <ul className="space-y-4 text-[12px] font-medium text-[#c0b6b0]">
                     <li><a href="#" className="hover:text-white transition-colors">Job Bootcamp</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Code 360</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Professional Certifications</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Student Certifications</a></li>
                   </ul>
                 </div>

                 <div>
                   <h4 className="text-white font-bold mb-5 text-[14px]">Community</h4>
                   <ul className="space-y-4 text-[12px] font-medium text-[#c0b6b0]">
                     <li><a href="#" className="hover:text-white transition-colors">10X Club</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Student Chapters</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Hire from us</a></li>
                   </ul>
                 </div>

              </div>

           </div>

           {/* Copyright & Social Row */}
           <div className="flex justify-between items-center text-[10px] font-bold text-[#8a817c]">
             <p>Copyright © Sunrise Mentors Pvt. Ltd.</p>
             <div className="flex gap-4">
               <span className="hover:text-white cursor-pointer transition-colors">Instagram</span>
               <span className="hover:text-white cursor-pointer transition-colors">Facebook</span>
               <span className="hover:text-white cursor-pointer transition-colors">Twitter</span>
               <span className="hover:text-white cursor-pointer transition-colors">Youtube</span>
               <span className="hover:text-white cursor-pointer transition-colors">Linkedin</span>
             </div>
           </div>

        </div>
      </div>

      {/* 2. Pitch Black "Important Links" Section */}
      <div className="bg-[#0f0f0f] py-16 relative overflow-hidden">
        
        {/* Massive Watermark */}
        <div className="absolute bottom-4 inset-x-0 w-full flex justify-center pointer-events-none select-none z-0">
          <span className="text-[90px] md:text-[150px] font-black tracking-tight text-[#161616]">
            Cod<span className="bg-gradient-to-b from-gray-400 via-[#161616] to-[#161616] bg-clip-text text-transparent">in</span>g Ninjas
          </span>
        </div>

        <div className="max-w-[1200px] mx-auto px-4 lg:px-8 relative z-10 w-full mb-16"> {/* added mb-16 for sticky bar buffer */}
          
          <h4 className="text-[#3b82f6] font-bold text-[14px] mb-8">Important Links</h4>

          <div className="grid grid-cols-1 gap-12 text-[11px]">
            
            {/* working professionals row */}
            <div className="flex flex-col md:flex-row gap-6">
               <h5 className="font-bold text-[#888888] w-[200px] flex-shrink-0">For working professionals</h5>
               <div className="flex-1 space-y-4 text-[#bfbfbf]">
                 <div><strong className="text-[#dcdcdc] block mb-1">Certification with IIT - Data Analytics:</strong> <a href="#" className="hover:underline">Professional Certification in Data Analytics with GenAI by Vishlesan i-hub, IIT Patna</a> | <a href="#" className="hover:underline">PG Certification in Data Analytics with GenAI by E&ICT Academy, IIT Guwahati</a> | <a href="#" className="hover:underline">Professional Certification in Data Analytics with GenAI by IIT Mandi - TIH</a></div>
                 <div><strong className="text-[#dcdcdc] block mb-1">Certification - Generative AI:</strong> <a href="#" className="hover:underline">Advanced Certification in GenAI & Multi Agent Systems by IBM Certification</a> | <a href="#" className="hover:underline">Advanced Certification in GenAI and Multi-Agent Systems by Coding Ninjas</a></div>
                 <div><strong className="text-[#dcdcdc] block mb-1">Job bootcamp - Software Development:</strong> <a href="#" className="hover:underline">Software Development with GenAI Program</a></div>
                 <div><strong className="text-[#dcdcdc] block mb-1">Job bootcamp - Data Science:</strong> <a href="#" className="hover:underline">Data Science with GenAI Program</a> | <a href="#" className="hover:underline">Data Analytics with GenAI Program</a></div>
               </div>
            </div>

            {/* College student row */}
            <div className="flex flex-col md:flex-row gap-6 border-t border-[#1a1a1a] pt-10">
               <h5 className="font-bold text-[#888888] w-[200px] flex-shrink-0">For College Students</h5>
               <div className="flex-1 space-y-4 text-[#bfbfbf]">
                 <div><strong className="text-[#dcdcdc] block mb-1">Certification with IIT - Data Analytics:</strong> <a href="#" className="hover:underline">Training and Internship Certification in Data Analytics</a></div>
                 <div><strong className="text-[#dcdcdc] block mb-1">Certification with IIT - Generative AI:</strong> <a href="#" className="hover:underline">Advanced Certification in Software Development with GenAI and DSA</a></div>
                 <div><strong className="text-[#dcdcdc] block mb-1">Certification with IIT - Data Structures & Algorithms:</strong> <a href="#" className="hover:underline">Advanced Certification in Data Structures and Algorithms</a></div>
               </div>
            </div>

          </div>

          {/* Payment Row */}
          <div className="mt-8 pt-10 flex flex-col md:flex-row items-center justify-between border-t border-[#1a1a1a] relative z-10 w-full mb-6">
             <div className="flex flex-col md:flex-row md:items-center gap-6">
               <h5 className="font-medium text-white text-[12px] leading-snug">We accept payments<br/>using:</h5>
               <div className="flex flex-wrap items-center gap-3">
                  {/* VISA */}
                  <div className="bg-white px-3 py-1 rounded flex items-center justify-center shadow-sm">
                    <span className="text-[#1a1f71] font-black italic tracking-tighter text-[13px]">VISA</span>
                  </div>
                  {/* PayPal */}
                  <div className="bg-white px-3 py-1 rounded flex items-center justify-center shadow-sm gap-[2px]">
                    <span className="text-[#003087] font-bold italic text-[12px]">Pay</span><span className="text-[#0079C1] font-bold italic text-[12px]">Pal</span>
                  </div>
                  {/* UPI */}
                  <div className="bg-white px-3 py-1 rounded flex items-center justify-center shadow-sm italic text-[#555] font-black text-[14px] tracking-tighter">
                    UPI<span className="text-[#0ea5e9] ml-0.5 transform translate-y-[-1px] rotate-[-5deg]">&gt;</span><span className="text-[#f97316] font-bold tracking-tight">|</span>
                  </div>
                  {/* No Cost EMI */}
                  <div className="bg-white px-3 py-1 rounded flex items-center justify-center shadow-sm">
                    <span className="text-gray-800 font-medium text-[11px]">No Cost EMI</span>
                  </div>
               </div>
             </div>

             <div className="flex items-center gap-4 mt-6 md:mt-0">
                {/* Blue Badge */}
                <div className="bg-[#4d7ef2] px-3.5 py-1.5 rounded flex items-center gap-2 shadow-md">
                  <div className="bg-white rounded-full flex items-center justify-center p-[2px]">
                    <ShieldCheck className="w-3 h-3 text-[#4d7ef2]" />
                  </div>
                  <span className="text-white font-[500] text-[11.5px] whitespace-nowrap">100% safe & secure payment</span>
                </div>
                {/* Razorpay */}
                <div className="bg-white px-3 py-1 rounded flex items-center shadow-sm">
                  <span className="text-[#0a2336] font-bold text-[14px] italic tracking-tight"><span className="text-[#2b84eb]">Razor</span>pay</span>
                </div>
             </div>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
