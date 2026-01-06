"use client";

import React from 'react';
import { PawPrint, ShieldCheck, Calendar } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    { id: 1, name: "Grooming", description: "Professional grooming services to keep your pet looking and feeling their best.", icon: PawPrint },
    { id: 2, name: "Veterinary Care", description: "Expert veterinary advice and care for your pet's health and well-being.", icon: ShieldCheck },
    { id: 3, name: "Pet Sitting", description: "Reliable and loving pet sitting services for when you're away.", icon: Calendar },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map(service => (
            <div key={service.id} className="text-center p-6 bg-white rounded-lg shadow-lg">
              <service.icon className="mx-auto mb-4 text-blue-600" size={48} />
              <h3 className="text-2xl font-bold mb-2">{service.name}</h3>
              <p className="text-gray-700">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;