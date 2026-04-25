import React, { useState } from 'react';

const courses = [
  {
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=400&h=200',
    title: 'Professional Certification in Data Analytics with GenAI',
    partner: 'IITM Pravartak, TIH IIT Madras',
    duration: '6 months',
    tags: [{text: 'Certification with IIT', color: 'bg-[#fff4e5] text-[#d97706]'}],
    isClosed: false
  },
  {
    image: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=400&h=200',
    title: 'Professional Certification in Data Analytics with GenAI',
    partner: 'IIT Mandi - TIH (Technology & Innovation Hub)',
    duration: '6 months',
    tags: [{text: 'Certification with IIT', color: 'bg-[#fff4e5] text-[#d97706]'}, {text: 'Enrolment closed', color: 'bg-[#fee2e2] text-[#ef4444]'}],
    isClosed: true
  },
  {
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=400&h=200',
    title: 'Professional Certification in Data Analytics with GenAI',
    partner: 'Vishlesan i-hub, IIT Patna',
    duration: '6 months',
    tags: [{text: 'Certification with IIT', color: 'bg-[#fff4e5] text-[#d97706]'}, {text: 'Enrolment closed', color: 'bg-[#fee2e2] text-[#ef4444]'}],
    isClosed: true
  }
];

const CourseOfferings = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Data Analytics', 'Generative AI', 'Software Development', 'Data Science'];

  return (
    <div id="courses" className="py-24 bg-white relative overflow-hidden font-sans">
      
      {/* Massive Watermark */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none z-0">
        <h2 className="text-[120px] md:text-[180px] font-black text-gray-100/60 tracking-tight leading-none whitespace-nowrap">OUR COURSES</h2>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20">
        
        <h3 className="text-[22px] font-bold text-[#1e1e1e] mb-6">For working professionals</h3>
        
        {/* Pills */}
        <div className="flex flex-wrap gap-3 mb-12">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-full text-[15px] transition-all border ${
                activeFilter === filter 
                ? 'border-gray-900 font-bold text-gray-900 bg-white' 
                : 'border-gray-200 text-gray-500 font-medium hover:border-gray-300'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Course Grid Layout exactly as screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, idx) => (
            <div key={idx} className="bg-white border border-[#e5e7eb] rounded-[24px] overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col group relative">
              
              {/* Image Section */}
              <div className="h-[180px] w-full relative">
                <img src={course.image} alt="campus" className="w-full h-full object-cover" />
                {/* Simulated course logo block overlap */}
                <div className="absolute -bottom-5 left-6 bg-white rounded-lg p-2 shadow-sm border border-gray-100 w-12 h-12 flex items-center justify-center">
                  <span className="text-[8px] font-bold leading-tight text-center text-gray-400">cour<br/>logo</span>
                </div>
              </div>

              {/* Content Section */}
              <div className="pt-8 px-6 pb-6 flex flex-col flex-grow relative">
                <h4 className="text-[18px] font-bold text-[#1e1e1e] leading-[1.3] mb-3 group-hover:text-[#f66c3b] transition-colors">
                  {course.title}
                </h4>
                <p className="text-[13px] text-gray-500 mb-6 font-medium">
                  {course.partner}
                </p>

                {/* Badge Row */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {course.tags.map((tag, tIdx) => (
                    <span key={tIdx} className={`px-2.5 py-1 rounded-[6px] text-[11px] font-[700] ${tag.color}`}>
                      {tag.text}
                    </span>
                  ))}
                </div>

                <div className="flex-grow"></div>

                {/* Footer Row */}
                <div className="flex justify-between items-end border-t border-gray-100 pt-4">
                  <div className="flex gap-1">
                    <span className="text-[10px] font-bold text-gray-400">COL</span>
                    <span className="text-[10px] font-bold text-gray-400">COL</span>
                    <span className="text-[10px] font-bold text-gray-400">COL</span>
                  </div>
                  <span className="text-[13px] font-medium text-gray-600">{course.duration}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default CourseOfferings;
