'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const featuredItems = [
  { 
    id: 1, 
    title: 'iPhone 15 Pro Max', 
    desc: 'Titanium design with A17 Pro chip', 
    price: 'Rs. 214,000',
    imgColor: 'bg-gradient-to-r from-gray-100 to-gray-200' 
  },
  { 
    id: 2, 
    title: 'Samsung Galaxy S24 Ultra', 
    desc: 'Galaxy AI is here. Epic, just like that.', 
    price: 'Rs. 199,999',
    imgColor: 'bg-gradient-to-r from-blue-50 to-purple-50' 
  },
  { 
    id: 3, 
    title: 'MacBook Pro M3', 
    desc: 'Mind-blowing. Head-turning.', 
    price: 'Rs. 285,000',
    imgColor: 'bg-gradient-to-r from-slate-100 to-gray-200' 
  },
];

export default function FeaturedCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === featuredItems.length - 1 ? 0 : prev + 1));
    }, 10000); // 10 seconds
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev === featuredItems.length - 1 ? 0 : prev + 1));
  const prev = () => setCurrent((prev) => (prev === 0 ? featuredItems.length - 1 : prev - 1));

  return (
    <div className="relative w-full h-[350px] md:h-[450px] bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 mb-8 group">
      {featuredItems.map((item, index) => (
        <div 
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out flex items-center justify-between p-12 md:p-24 ${item.imgColor} ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <div className="max-w-xl">
            <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider rounded-md mb-4">Featured</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">{item.title}</h2>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 font-medium">{item.desc}</p>
            <div className="flex items-center gap-6">
              <span className="text-3xl font-bold text-gray-900">{item.price}</span>
              <button className="px-8 py-3 bg-gray-900 text-white font-bold rounded-lg hover:bg-gray-800 transition-colors">
                View Deal
              </button>
            </div>
          </div>
          
          <div className="hidden md:flex w-64 h-64 bg-black/5 rounded-full items-center justify-center">
            <span className="text-gray-400 font-medium">Image</span>
          </div>
        </div>
      ))}
      
      {/* Controls */}
      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/80 rounded-full shadow-md text-gray-800 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity focus:outline-none">
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/80 rounded-full shadow-md text-gray-800 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity focus:outline-none">
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {featuredItems.map((_, idx) => (
          <button 
            key={idx} 
            onClick={() => setCurrent(idx)}
            className={`w-12 h-1.5 rounded-full transition-colors focus:outline-none ${idx === current ? 'bg-blue-600' : 'bg-gray-300'}`}
          />
        ))}
      </div>
    </div>
  );
}
