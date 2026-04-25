import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CourseOfferings from './components/CourseOfferings';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import LearningModel from './components/LearningModel';
import Press from './components/Press';
import Footer from './components/Footer';
import StickyBar from './components/StickyBar';
import LoginModal from './components/LoginModal';

function App() {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans antialiased text-gray-900 selection:bg-orange-200 selection:text-orange-900 bg-white flex flex-col relative w-full overflow-x-hidden">
      <Navbar onLoginClick={() => setLoginOpen(true)} />
      <main>
        <Hero />
        <CourseOfferings />
        <WhyUs />
        <Testimonials />
        <LearningModel />
        <Press />
      </main>
      <Footer />
      <StickyBar />
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}

export default App;
