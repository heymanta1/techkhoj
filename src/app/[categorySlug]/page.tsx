import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { ArrowLeft, ChevronRight } from 'lucide-react';

export default async function CategoryPage({ params }: { params: Promise<{ categorySlug: string }> }) {
  const { categorySlug } = await params;

  // Reserved routes that shouldn't be treated as categories
  if (['compare', 'stores'].includes(categorySlug)) {
    return null; 
  }
  
  const category = await prisma.category.findUnique({
    where: { slug: categorySlug }
  });

  const categoryName = category ? category.name : categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1).replace(/-/g, ' ');
  const categoryDescription = category?.description || `Browse the latest ${categoryName} with updated specs and prices.`;

  const products = category ? await prisma.product.findMany({
    where: { 
      categoryId: category.id,
      isPublished: true 
    },
    include: {
      brand: true,
      images: {
        where: { isPrimary: true },
        take: 1
      }
    },
    orderBy: { createdAt: 'desc' }
  }) : [];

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

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">{categoryName}</span>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">{categoryName} in Nepal</h1>
          <p className="text-gray-500 mt-2">{categoryDescription}</p>
        </div>

        {products.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 p-12 text-center py-20 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No {categoryName} Found</h3>
            <p className="text-gray-500">We don't have any products in this category right now. Check back later!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {products.map((product) => (
              <Link href={`/product/${product.slug}`} key={product.id} className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-lg transition-all group flex flex-col h-full">
                <div className="aspect-square bg-white rounded-lg mb-4 flex items-center justify-center relative overflow-hidden group-hover:opacity-90 transition-opacity">
                  {product.images[0] ? (
                    <img src={product.images[0].url} alt={product.name} className="object-contain w-full h-full mix-blend-multiply" />
                  ) : (
                    <div className="w-full h-full bg-gray-50 flex items-center justify-center text-gray-400 text-xs font-medium">No Image</div>
                  )}
                  {product.previousPrice && product.previousPrice > product.currentPrice && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide shadow-sm">Sale</span>
                  )}
                </div>
                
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
