import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Check, X, ChevronRight } from 'lucide-react';

export default async function ProductDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      brand: true,
      category: true,
      images: true,
    }
  });

  if (!product) {
    notFound();
  }

  const primaryImage = product.images.find(img => img.isPrimary) || product.images[0];
  const specs = product.specifications as Record<string, string> || {};

  return (
    <div className="min-h-screen bg-white font-sans pb-24">
      {/* Navbar (Simple version for inner pages) */}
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

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="hover:text-blue-600 cursor-pointer">{product.category.name}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">{product.name}</span>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Top Section: Image & Basic Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 flex items-center justify-center aspect-square md:aspect-[4/3] lg:aspect-square relative">
            {primaryImage ? (
              <img src={primaryImage.url} alt={product.name} className="w-full h-full object-contain mix-blend-multiply" />
            ) : (
              <span className="text-gray-400">No Image Available</span>
            )}
            {product.previousPrice && product.previousPrice > product.currentPrice && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm uppercase tracking-wider">Sale</span>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider rounded-full">{product.brand.name}</span>
              <span className="text-sm text-gray-500">Model: {product.slug.toUpperCase()}</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-4">{product.name}</h1>
            <p className="text-lg text-gray-600 mb-6">{product.shortDescription}</p>

            <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 mb-8">
              <div className="text-sm text-gray-500 mb-1">Current Market Price in Nepal</div>
              <div className="flex items-end gap-4">
                <span className="text-4xl font-black text-red-600">Rs. {product.currentPrice.toLocaleString()}</span>
                {product.previousPrice && (
                  <span className="text-xl text-gray-400 line-through mb-1">Rs. {product.previousPrice.toLocaleString()}</span>
                )}
              </div>
            </div>

            {/* Key Features */}
            {product.keyFeatures.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Key Features</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {product.keyFeatures.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="mt-1 bg-blue-100 p-1 rounded-full text-blue-700 shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Details & Specs Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Details (Pros/Cons + Description) */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Pros & Cons */}
            {(product.pros.length > 0 || product.cons.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {product.pros.length > 0 && (
                  <div className="bg-green-50/50 rounded-xl p-6 border border-green-100">
                    <h3 className="text-green-800 font-bold mb-4 flex items-center gap-2">
                      <Check className="w-5 h-5" /> What we like
                    </h3>
                    <ul className="space-y-2">
                      {product.pros.map((pro, idx) => (
                        <li key={idx} className="text-gray-700 flex items-start gap-2">
                          <span className="text-green-500 font-bold">•</span> {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {product.cons.length > 0 && (
                  <div className="bg-red-50/50 rounded-xl p-6 border border-red-100">
                    <h3 className="text-red-800 font-bold mb-4 flex items-center gap-2">
                      <X className="w-5 h-5" /> What we don't like
                    </h3>
                    <ul className="space-y-2">
                      {product.cons.map((con, idx) => (
                        <li key={idx} className="text-gray-700 flex items-start gap-2">
                          <span className="text-red-500 font-bold">•</span> {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Full Description */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-2">Overview</h2>
              <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
                {product.fullDescription}
              </div>
            </div>
          </div>

          {/* Specifications Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden sticky top-24">
              <div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
                <h3 className="text-lg font-bold text-gray-900">Technical Specifications</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {Object.entries(specs).length > 0 ? (
                  Object.entries(specs).map(([key, value]) => (
                    <div key={key} className="px-6 py-4 grid grid-cols-2 gap-4 hover:bg-gray-50/50 transition-colors">
                      <div className="text-sm font-medium text-gray-500">{key}</div>
                      <div className="text-sm text-gray-900 font-medium text-right">{String(value)}</div>
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-8 text-center text-gray-500 text-sm">
                    No specifications provided for this product.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
