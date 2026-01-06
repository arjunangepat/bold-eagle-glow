"use client";

import React from 'react';

const FeaturedProducts = () => {
  const products = [
    { id: 1, name: "Grain-Free Salmon Dog Food", description: "High-quality, protein-rich food for active dogs.", imageUrl: "https://images.unsplash.com/photo-1583511655826-05700d52f4d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80" },
    { id: 2, name: "Feather Wand Cat Toy", description: "Engaging toy to stimulate your cat's hunting instincts.", imageUrl: "https://images.unsplash.com/photo-1592194996308-7b4387814635?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80" },
    { id: 3, name: "Orthopedic Memory Foam Pet Bed", description: "Provides ultimate comfort and support for pets of all ages.", imageUrl: "https://images.unsplash.com/photo-1589232016179-65c5c3620207?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80" },
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src={product.imageUrl} alt={product.name} className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                <p className="text-gray-700 mb-4">{product.description}</p>
                <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full transition duration-300">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;