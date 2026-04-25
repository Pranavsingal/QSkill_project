import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronRight, Sparkles } from 'lucide-react';

// ─── Menu Data ────────────────────────────────────────────────────────────────

const PROFESSIONALS_MENU = [
  {
    domain: 'Data Analytics',
    certifications: [
      { partner: 'IITM Pravartak, TIH IIT Madras', title: 'Professional Certification in Data Analytics with GenAI', closed: false },
      { partner: 'IIT Mandi – TIH (Technology & Innovation Hub)', title: 'Professional Certification in Data Analytics with GenAI', closed: true },
      { partner: 'Vishlesan i-hub, IIT Patna', title: 'PG Certification in Data Analytics with GenAI', closed: true },
      { partner: 'E&ICT Academy, IIT Guwahati', title: 'PG Certification in Data Analytics with GenAI', closed: true },
    ],
    bootcamps: [
      { partner: 'Coding Ninjas', title: 'Data Analytics with GenAI Program by Coding Ninjas Job Bootcamp' },
    ],
  },
  {
    domain: 'Generative AI',
    certifications: [
      { partner: 'IITM Pravartak, TIH IIT Madras', title: 'Professional Certification in Generative AI & ML', closed: false },
      { partner: 'IIT Roorkee – TIDES', title: 'Post Graduate Certificate in AI & ML', closed: false },
    ],
    bootcamps: [
      { partner: 'Coding Ninjas', title: 'GenAI Job Bootcamp – Industry Ready Program' },
    ],
  },
  {
    domain: 'Software Development',
    certifications: [
      { partner: 'IITM Pravartak, TIH IIT Madras', title: 'Advanced Certification in Full Stack Development', closed: false },
      { partner: 'IIT Guwahati – E&ICT', title: 'PG Certification in Full Stack Development', closed: true },
    ],
    bootcamps: [
      { partner: 'Coding Ninjas', title: 'Full Stack Dev Job Bootcamp – MERN Stack' },
    ],
  },
  {
    domain: 'Data Science',
    certifications: [
      { partner: 'IIT Mandi – TIH', title: 'Professional Certification in Data Science with AI', closed: false },
      { partner: 'E&ICT Academy, IIT Guwahati', title: 'PG Certification in Data Science', closed: true },
    ],
    bootcamps: [
      { partner: 'Coding Ninjas', title: 'Data Science with AI Job Bootcamp' },
    ],
  },
];

const STUDENTS_MENU = [
  {
    domain: 'Data Analytics',
    certifications: [
      { partner: 'IITM Pravartak, TIH IIT Madras', title: 'Advanced Certification in Data Analytics', closed: false },
    ],
    bootcamps: [],
  },
  {
    domain: 'Generative AI',
    certifications: [
      { partner: 'IIT Roorkee – TIDES', title: 'Certificate Program in AI & ML for Students', closed: false },
    ],
    bootcamps: [],
  },
  {
    domain: 'Software Development',
    certifications: [
      { partner: 'IITM Pravartak, TIH IIT Madras', title: 'Advanced Certification in Full Stack Dev', closed: false },
    ],
    bootcamps: [],
  },
  {
    domain: 'Data Structures and Algorithms',
    certifications: [
      { partner: 'IITM Pravartak, TIH IIT Madras', title: 'Advanced Certification in Data Structures and Algorithms', closed: false },
    ],
    bootcamps: [],
  },
];

// ─── Partner Icon placeholder ─────────────────────────────────────────────────
const PartnerIcon = ({ name }) => {
  const colors = { 'Coding Ninjas': '#f66c3b', 'IIT': '#1a56db', default: '#6366f1' };
  const bg = name?.includes('Coding') ? colors['Coding Ninjas'] : colors['IIT'];
  const initials = name?.split(' ').slice(0, 2).map(w => w[0]).join('') || 'CN';
  return (
    <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white text-[10px] font-bold" style={{ background: bg }}>
      {initials}
    </div>
  );
};

// ─── Mega Dropdown ────────────────────────────────────────────────────────────
const MegaDropdown = ({ items }) => {
  const [activeDomain, setActiveDomain] = useState(items[0]?.domain);
  const activeItem = items.find(i => i.domain === activeDomain) || items[0];

  return (
    <div
      className="absolute top-full left-1/2 -translate-x-1/2 bg-white shadow-2xl rounded-2xl border border-gray-100 overflow-hidden flex"
      style={{ width: '820px', animation: 'dropdownFadeIn 0.18s ease-out' }}
    >
      {/* Left – Domain sidebar */}
      <div className="w-[260px] shrink-0 border-r border-gray-100 py-4" style={{ background: '#faf9f8' }}>
        <p className="px-5 pb-2 text-[11px] font-[700] text-gray-400 uppercase tracking-widest">Domain</p>
        {items.map(item => (
          <button
            key={item.domain}
            onMouseEnter={() => setActiveDomain(item.domain)}
            onClick={() => setActiveDomain(item.domain)}
            className={`w-full text-left flex items-center justify-between px-5 py-[10px] text-[14px] font-[500] transition-colors rounded-lg mx-1 group
              ${activeDomain === item.domain
                ? 'bg-white text-[#333] font-[600] shadow-sm'
                : 'text-[#555] hover:bg-white hover:text-[#333]'
              }`}
            style={{ width: 'calc(100% - 8px)' }}
          >
            {item.domain}
            <ChevronRight className={`w-4 h-4 transition-colors ${activeDomain === item.domain ? 'text-[#f66c3b]' : 'text-gray-300 group-hover:text-gray-400'}`} />
          </button>
        ))}
      </div>

      {/* Right – Course content */}
      <div className="flex-1 p-6 overflow-y-auto" style={{ maxHeight: '420px' }}>
        <div className={`grid gap-6 ${activeItem?.bootcamps?.length ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {/* Certification with IIT */}
          {activeItem?.certifications?.length > 0 && (
            <div>
              <p className="text-[11px] font-[700] text-gray-400 uppercase tracking-widest mb-3">
                Certification with IIT
              </p>
              <div className="flex flex-col gap-3">
                {activeItem.certifications.map((course, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex items-start gap-2.5 group hover:bg-gray-50 rounded-lg p-2 -mx-2 transition-colors"
                  >
                    <PartnerIcon name={course.partner} />
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-[600] text-[#1a56db] group-hover:underline leading-tight truncate">
                        {course.partner}
                      </p>
                      <p className="text-[13px] text-[#333] leading-snug mt-0.5">{course.title}</p>
                      {course.closed && (
                        <span className="inline-block mt-1 text-[10px] font-[600] text-white bg-[#333] rounded-full px-2 py-0.5">
                          Enrolment closed
                        </span>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Job Bootcamp */}
          {activeItem?.bootcamps?.length > 0 && (
            <div>
              <p className="text-[11px] font-[700] text-gray-400 uppercase tracking-widest mb-3">
                Job Bootcamp
              </p>
              <div className="flex flex-col gap-3">
                {activeItem.bootcamps.map((course, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex items-start gap-2.5 group hover:bg-gray-50 rounded-lg p-2 -mx-2 transition-colors"
                  >
                    <PartnerIcon name={course.partner} />
                    <div>
                      <p className="text-[12px] font-[600] text-[#f66c3b] group-hover:underline leading-tight">
                        {course.partner}
                      </p>
                      <p className="text-[13px] text-[#333] leading-snug mt-0.5">{course.title}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes dropdownFadeIn {
          from { opacity: 0; transform: translateX(-50%) translateY(-8px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  );
};

// ─── Nav Item with dropdown ───────────────────────────────────────────────────
const NavItem = ({ label, menuItems }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const timerRef = useRef(null);

  const handleMouseEnter = () => {
    clearTimeout(timerRef.current);
    setOpen(true);
  };
  const handleMouseLeave = () => {
    timerRef.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <div
      ref={ref}
      className="relative h-full flex items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className={`flex items-center text-[15px] font-[600] transition-colors py-6 border-b-2 gap-1
          ${open
            ? 'text-[#f66c3b] border-[#f66c3b]'
            : 'text-[#333333] border-transparent hover:text-[#f66c3b] hover:border-[#f66c3b]'
          }`}
      >
        {label}
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180 text-[#f66c3b]' : 'text-gray-400'}`}
          strokeWidth={2.5}
        />
      </button>

      {open && <MegaDropdown items={menuItems} />}
    </div>
  );
};

// ─── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = ({ onLoginClick }) => {
  return (
    <>
      {/* Top Banner */}
      <div
        className="py-2 border-b border-gray-100 flex items-center justify-center gap-2 text-[14px]"
        style={{
          background: 'linear-gradient(90deg,#fde7ef 3.37%,#fee9e2 15.87%,#fff6e4 42.31%,#e8f3e8 74.04%,#e8f5f5 87.5%,#e3f3ff 96.15%)',
        }}
      >
        <Sparkles className="w-4 h-4 text-yellow-500 fill-yellow-500" />
        <span className="text-gray-800 font-medium">
          Become AI ready{' '}
          <a href="#" className="font-bold underline hover:text-[#f66c3b] ml-1">
            check our AI courses
          </a>
        </span>
      </div>

      {/* Main Navbar */}
      <nav className="w-full bg-white z-50 sticky top-0 border-b border-gray-100 h-[72px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">

            <div className="flex items-center gap-10 h-full">
              {/* Logo */}
              <a href="/" className="flex flex-shrink-0 items-center gap-[4px] cursor-pointer group">
                <div className="w-[32px] h-[32px] rounded-full bg-[#3b3b3b] flex items-center justify-center shrink-0">
                  <div className="w-[16px] h-[12px] bg-transparent border-l-[4px] border-t-[4px] border-b-[4px] border-[#f87820] rounded-l-[2px] relative flex items-center overflow-visible">
                    <div className="flex gap-[2px] ml-1 mt-[1px]">
                      <div className="w-[4px] h-[2px] bg-white -rotate-12 rounded-sm"></div>
                      <div className="w-[4px] h-[2px] bg-white rotate-12 rounded-sm"></div>
                    </div>
                  </div>
                </div>
                <span className="text-[24px] font-[700] tracking-tight text-[#222222] leading-none transform translate-y-[-1px]">
                  coding<span className="font-[400] text-[#666666]">ninjas</span>
                </span>
              </a>

              {/* Nav Items */}
              <div className="hidden lg:flex items-center gap-8 h-full">
                <NavItem label="For working professionals" menuItems={PROFESSIONALS_MENU} />
                <NavItem label="For College Students" menuItems={STUDENTS_MENU} />
              </div>
            </div>

            {/* Login */}
            <div className="flex items-center">
              <button
                onClick={onLoginClick}
                className="bg-[#f66c3b] text-white px-7 py-2 rounded-lg text-[15px] font-[600] hover:bg-[#eb5b29] transition-colors"
              >
                Login
              </button>
            </div>

          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
