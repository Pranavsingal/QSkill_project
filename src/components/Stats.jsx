import React from 'react';

const stats = [
  { id: 1, name: 'Students Enrolled', value: '1,50,000+' },
  { id: 2, name: 'Hiring Partners', value: '1000+' },
  { id: 3, name: 'Highest CTC', value: '1.2 Cr' },
  { id: 4, name: 'Average CTC', value: '9 LPA' },
];

const Stats = () => {
  return (
    <div className="bg-ninja-dark py-16 sm:py-20 relative overflow-hidden">
      {/* Background decorations for dark theme */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-full blur-[100px] opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-[100px] opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            Trusted by Learners & Employers alike
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Our numbers speak for the quality of our community and programs.
          </p>
        </div>
        
        <dl className="mt-10 text-center grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <dt className="order-2 mt-2 text-lg leading-6 font-medium text-gray-400">
                {stat.name}
              </dt>
              <dd className="order-1 text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-ninja-brand to-orange-400 tracking-tight">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default Stats;
