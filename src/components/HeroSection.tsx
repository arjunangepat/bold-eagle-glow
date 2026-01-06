"use client";

import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative h-screen bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1583511655826-05700d52f4d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80')" }}>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 flex items-center justify-center h-full text-white text-center px-4">
        <div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">Your Pet's Best Friend Awaits!</h1>
          <p className="text-xl md:text-2xl mb-8">Discover the finest products and services for your beloved companions.</p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-full text-lg transition duration-300">
            Explore Our Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;