import Link from 'next/link';
import { Search, ShoppingCart, MapPin, Menu, Cpu } from 'lucide-react';
import FeaturedCarousel from '@/components/ui/FeaturedCarousel';
import { prisma } from '@/lib/prisma';

export default async function Home() {
  const products = await prisma.product.findMany({
    where: { isPublished: true },
    include: {
      brand: true,
      images: {
        where: { isPrimary: true },
        take: 1
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Top Navbar */}
      <nav className="w-full sticky top-0 z-50">
        {/* Main Header */}
        <div className="w-full bg-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 gap-4">
              {/* Logo */}
              <Link href="/" className="flex-shrink-0 flex items-center">
                <span className="text-2xl font-extrabold tracking-tight">
                  Tech<span className="text-blue-300">Khoj</span>
                </span>
              </Link>

              {/* Search Bar */}
              <div className="flex-1 max-w-2xl hidden md:block">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full py-2 pl-4 pr-10 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 cursor-pointer" />
                </div>
              </div>

              {/* Right Icons */}
              <div className="flex items-center gap-6">
                <Link href="/stores" className="hidden lg:flex items-center gap-2 hover:text-blue-200 transition-colors">
                  <MapPin className="w-6 h-6" />
                  <div className="flex flex-col text-left">
                    <span className="text-[13px] font-semibold leading-tight">Store Location</span>
                    <span className="text-[11px] text-blue-200 leading-tight">Find near you</span>
                  </div>
                </Link>
                <div className="h-8 w-px bg-white/20 hidden lg:block"></div>
                <Link href="/admin" className="flex items-center gap-2 hover:text-blue-200 transition-colors">
                  <div className="flex flex-col text-left">
                    <span className="text-[13px] font-semibold leading-tight">Admin</span>
                    <span className="text-[11px] text-blue-200 leading-tight">Dashboard</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Category Nav */}
        <div className="w-full bg-blue-800 text-white border-t border-blue-700/50 shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center h-12 gap-6 overflow-x-auto no-scrollbar">
              <button className="flex-shrink-0 flex items-center gap-2 hover:text-blue-200 transition-colors hidden md:flex">
                <Menu className="w-5 h-5" />
                <span className="text-sm font-semibold tracking-wide">All Categories</span>
              </button>
              
              <Link href="/compare" className="flex-shrink-0 flex items-center gap-2 px-4 py-1.5 bg-yellow-500 text-blue-900 text-sm font-bold rounded-sm hover:bg-yellow-400 transition-colors">
                <Cpu className="w-4 h-4" />
                <span>Compare Products</span>
                <span className="bg-white/30 px-1.5 py-0.5 text-[10px] uppercase rounded-sm ml-1">New</span>
              </Link>

              <div className="flex items-center gap-6 text-sm font-medium">
                <Link href="/smartphones" className="hover:text-blue-200 whitespace-nowrap">Smartphones</Link>
                <Link href="/laptops" className="hover:text-blue-200 whitespace-nowrap">Laptops</Link>
                <Link href="/tablets" className="hover:text-blue-200 whitespace-nowrap">Tablets</Link>
                <Link href="/accessories" className="hover:text-blue-200 whitespace-nowrap">Accessories</Link>
                <Link href="/audio" className="hover:text-blue-200 whitespace-nowrap">Audio & Earbuds</Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FeaturedCarousel />
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">All Products</span>
        </div>

        {/* Header and Sorting */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Latest Tech Products</h1>
            <p className="text-sm text-gray-500 mt-1">Showing all latest devices with updated prices.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Sort by:</span>
            <select className="text-sm border-gray-300 rounded-md py-1.5 pl-3 pr-8 focus:ring-blue-500 focus:border-blue-500 border bg-white text-gray-900">
              <option>Latest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Popularity</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 p-12 text-center py-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No Products Found</h3>
            <p className="text-gray-500">There are currently no published products in the catalog. Check back later!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {products.map((product) => (
              <Link href={`/product/${product.slug}`} key={product.id} className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-lg transition-all group flex flex-col h-full">
                {/* Product Image */}
                <div className="aspect-square bg-white rounded-lg mb-4 flex items-center justify-center relative overflow-hidden group-hover:opacity-90 transition-opacity">
                  {product.images[0] ? (
                    <img src={product.images[0].url} alt={product.name} className="object-contain w-full h-full" />
                  ) : (
                    <div className="w-full h-full bg-gray-50 flex items-center justify-center text-gray-400 text-xs font-medium">No Image</div>
                  )}
                  {product.previousPrice && product.previousPrice > product.currentPrice && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide shadow-sm">Sale</span>
                  )}
                </div>
                
                {/* Product Info */}
                <div className="flex flex-col flex-grow">
                  <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">{product.brand?.name}</div>
                  <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="mt-auto pt-2">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-bold text-red-600 text-lg">Rs. {product.currentPrice.toLocaleString()}</span>
                      {product.previousPrice && (
                        <span className="text-xs text-gray-400 line-through">Rs. {product.previousPrice.toLocaleString()}</span>
                      )}
                    </div>
                    <button className="w-full mt-3 py-2 bg-gray-50 text-blue-700 text-sm font-semibold rounded-md border border-gray-200 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
