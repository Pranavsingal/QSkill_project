import React from 'react';

const HiringPartners = () => {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-8">
          Top Product Based Companies Trust Us
        </h2>
        
        <div className="flex flex-wrap justify-center gap-12 items-center opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="w-32 hover:scale-110 transition-transform">
            <svg className="w-full h-auto text-gray-400" viewBox="0 0 100 30" fill="currentColor">
              <text x="0" y="20" fontSize="24" fontWeight="bold">Amazon</text>
            </svg>
          </div>
          <div className="w-32 hover:scale-110 transition-transform">
            <svg className="w-full h-auto text-gray-400" viewBox="0 0 100 30" fill="currentColor">
              <text x="0" y="20" fontSize="24" fontWeight="bold">Google</text>
            </svg>
          </div>
          <div className="w-32 hover:scale-110 transition-transform">
            <svg className="w-full h-auto text-gray-400" viewBox="0 0 100 30" fill="currentColor">
              <text x="0" y="20" fontSize="24" fontWeight="bold">Microsoft</text>
            </svg>
          </div>
          <div className="w-32 hover:scale-110 transition-transform">
            <svg className="w-full h-auto text-gray-400" viewBox="0 0 100 30" fill="currentColor">
              <text x="0" y="20" fontSize="24" fontWeight="bold">Flipkart</text>
            </svg>
          </div>
          <div className="w-32 hover:scale-110 transition-transform">
            <svg className="w-full h-auto text-gray-400" viewBox="0 0 100 30" fill="currentColor">
              <text x="0" y="20" fontSize="24" fontWeight="bold">Paytm</text>
            </svg>
          </div>
        </div>
        
        <div className="mt-12">
          <button className="text-gray-600 font-semibold border-b-2 border-transparent hover:border-ninja-brand hover:text-ninja-brand transition-colors pb-1">
            View all 1000+ Hiring Partners →
          </button>
        </div>
      </div>
    </div>
  );
};

export default HiringPartners;
