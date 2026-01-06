"use client";

import React from 'react';
import HeroSection from './components/HeroSection';
import FeaturedProducts from './components/FeaturedProducts';
import ServicesSection from './components/ServicesSection';

function App() {
  return (
    <div className="font-sans antialiased">
      <HeroSection />
      <FeaturedProducts />
      <ServicesSection />
      {/* Add other components or content here */}
    </div>
  );
}

export default App;