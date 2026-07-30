'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRightLeft } from 'lucide-react';

type ProductOption = {
  id: string;
  slug: string;
  name: string;
  brandName: string;
};

export default function CompareSelector({ products, currentP1, currentP2 }: { products: ProductOption[], currentP1?: string, currentP2?: string }) {
  const router = useRouter();
  const [p1, setP1] = useState(currentP1 || '');
  const [p2, setP2] = useState(currentP2 || '');

  const handleCompare = () => {
    if (p1 && p2) {
      router.push(`/compare?p1=${p1}&p2=${p2}`);
    } else if (p1) {
      router.push(`/compare?p1=${p1}`);
    } else if (p2) {
      router.push(`/compare?p2=${p2}`);
    } else {
      router.push(`/compare`);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
      <div className="flex flex-col md:flex-row items-end gap-6 justify-center">
        <div className="w-full md:w-80">
          <label className="block text-sm font-semibold text-gray-700 mb-2">First Product</label>
          <select 
            value={p1} 
            onChange={(e) => setP1(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
          >
            <option value="">Select a product...</option>
            {products.map(p => (
              <option key={`p1-${p.id}`} value={p.slug}>{p.brandName} - {p.name}</option>
            ))}
          </select>
        </div>

        <div className="hidden md:flex items-center justify-center bg-blue-100 text-blue-600 rounded-full w-12 h-12 shrink-0 mb-1">
          <ArrowRightLeft className="w-5 h-5" />
        </div>

        <div className="w-full md:w-80">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Second Product</label>
          <select 
            value={p2} 
            onChange={(e) => setP2(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
          >
            <option value="">Select a product...</option>
            {products.map(p => (
              <option key={`p2-${p.id}`} value={p.slug}>{p.brandName} - {p.name}</option>
            ))}
          </select>
        </div>

        <button 
          onClick={handleCompare}
          disabled={!p1 || !p2}
          className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Compare Now
        </button>
      </div>
    </div>
  );
}
