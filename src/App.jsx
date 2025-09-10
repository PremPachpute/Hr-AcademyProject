import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Vision from './components/Vision';
import CoreFocus from './components/CoreFocus';
import Courses from './components/Courses';
import VideoSection from './components/VideoSection';
import Testimonials from './components/Testimonials';
import Placements from './components/Placements';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Vision />
      <CoreFocus />
      <Courses />
      <VideoSection />
      <Testimonials />
      <Placements />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;