import Link from 'next/link';
import { ArrowLeft, MapPin } from 'lucide-react';

export default function StoresPage() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-24">
      {/* Navbar (Simple version) */}
      <nav className="w-full bg-blue-900 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="text-2xl font-extrabold tracking-tight">
            Tech<span className="text-blue-300">Khoj</span>
          </Link>
          <Link href="/" className="text-sm font-medium hover:text-blue-200 flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 mt-10">
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center shadow-sm">
          <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <MapPin className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Store Locations</h1>
          <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
            We are currently an online-only platform aggregating the best prices. Physical store locations will be added in a future update!
          </p>
          <Link href="/" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 transition-colors shadow-md">
            Go Back Home
          </Link>
        </div>
      </main>
    </div>
  );
}
