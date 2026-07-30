import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { ArrowLeft, Check, X, Cpu } from 'lucide-react';
import CompareSelector from '@/components/ui/CompareSelector';

// Note: In Next.js 15, searchParams in pages must be treated as a Promise.
export default async function ComparePage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const params = await searchParams;
  const p1Slug = typeof params.p1 === 'string' ? params.p1 : undefined;
  const p2Slug = typeof params.p2 === 'string' ? params.p2 : undefined;

  // Fetch all published products for the selector
  const allProductsData = await prisma.product.findMany({
    where: { isPublished: true },
    select: { id: true, slug: true, name: true, brand: { select: { name: true } } },
    orderBy: { name: 'asc' }
  });

  const productOptions = allProductsData.map(p => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    brandName: p.brand.name
  }));

  let product1 = null;
  let product2 = null;
  let specKeys: string[] = [];

  if (p1Slug && p2Slug) {
    const fetchedProducts = await prisma.product.findMany({
      where: { slug: { in: [p1Slug, p2Slug] }, isPublished: true },
      include: {
        brand: true,
        images: { where: { isPrimary: true }, take: 1 }
      }
    });

    product1 = fetchedProducts.find(p => p.slug === p1Slug);
    product2 = fetchedProducts.find(p => p.slug === p2Slug);

    // Extract all unique specification keys from both products
    const specs1 = product1?.specifications as Record<string, string> || {};
    const specs2 = product2?.specifications as Record<string, string> || {};
    const keysSet = new Set([...Object.keys(specs1), ...Object.keys(specs2)]);
    specKeys = Array.from(keysSet).sort();
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-24">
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Compare Products</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Select any two devices below to compare their prices, specifications, and features side-by-side.</p>
        </div>

        <CompareSelector products={productOptions} currentP1={p1Slug} currentP2={p2Slug} />

        {product1 && product2 ? (
          <div className="mt-12 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Table Header (Images & Basic Info) */}
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200 border-b border-gray-200">
              <div className="p-6 bg-gray-50 hidden md:flex flex-col justify-end">
                <h3 className="text-xl font-bold text-gray-900">Side-by-side Comparison</h3>
              </div>
              
              {/* Product 1 Header */}
              <div className="p-8 text-center flex flex-col items-center">
                <div className="w-40 h-40 relative mb-4">
                  {product1.images[0] ? (
                    <img src={product1.images[0].url} alt={product1.name} className="w-full h-full object-contain mix-blend-multiply" />
                  ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-sm text-gray-400 rounded-lg">No Image</div>
                  )}
                </div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">{product1.brand.name}</span>
                <Link href={`/product/${product1.slug}`} className="text-xl font-bold text-gray-900 hover:text-blue-600 mb-3">{product1.name}</Link>
                <div className="text-2xl font-black text-red-600">Rs. {product1.currentPrice.toLocaleString()}</div>
              </div>

              {/* Product 2 Header */}
              <div className="p-8 text-center flex flex-col items-center">
                <div className="w-40 h-40 relative mb-4">
                  {product2.images[0] ? (
                    <img src={product2.images[0].url} alt={product2.name} className="w-full h-full object-contain mix-blend-multiply" />
                  ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-sm text-gray-400 rounded-lg">No Image</div>
                  )}
                </div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">{product2.brand.name}</span>
                <Link href={`/product/${product2.slug}`} className="text-xl font-bold text-gray-900 hover:text-blue-600 mb-3">{product2.name}</Link>
                <div className="text-2xl font-black text-red-600">Rs. {product2.currentPrice.toLocaleString()}</div>
              </div>
            </div>

            {/* General Information Rows */}
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200 border-b border-gray-200">
              <div className="p-4 md:p-6 bg-gray-50 font-semibold text-gray-900">Brief Overview</div>
              <div className="p-4 md:p-6 text-gray-700 text-sm">{product1.shortDescription}</div>
              <div className="p-4 md:p-6 text-gray-700 text-sm">{product2.shortDescription}</div>
            </div>

            {/* Technical Specifications */}
            {specKeys.length > 0 && (
              <div className="bg-blue-50/50 p-4 border-b border-gray-200">
                <h4 className="font-bold text-blue-900 uppercase tracking-wider text-sm px-2">Technical Specifications</h4>
              </div>
            )}
            
            {specKeys.map(key => {
              const val1 = (product1!.specifications as Record<string, string>)[key] || '-';
              const val2 = (product2!.specifications as Record<string, string>)[key] || '-';
              
              return (
                <div key={key} className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200 border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
                  <div className="p-4 md:p-6 bg-gray-50/50 font-semibold text-gray-700 text-sm">{key}</div>
                  <div className="p-4 md:p-6 text-gray-900 text-sm font-medium">{val1}</div>
                  <div className="p-4 md:p-6 text-gray-900 text-sm font-medium">{val2}</div>
                </div>
              );
            })}

            {/* Pros & Cons */}
            <div className="bg-blue-50/50 p-4 border-b border-gray-200 mt-4">
              <h4 className="font-bold text-blue-900 uppercase tracking-wider text-sm px-2">Pros & Cons</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              <div className="p-4 md:p-6 bg-gray-50 hidden md:block"></div>
              
              <div className="p-4 md:p-6">
                <div className="mb-4">
                  {product1.pros.map((pro, idx) => (
                    <div key={idx} className="flex items-start gap-2 mb-2 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" /> <span>{pro}</span>
                    </div>
                  ))}
                </div>
                <div>
                  {product1.cons.map((con, idx) => (
                    <div key={idx} className="flex items-start gap-2 mb-2 text-sm text-gray-700">
                      <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /> <span>{con}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 md:p-6">
                <div className="mb-4">
                  {product2.pros.map((pro, idx) => (
                    <div key={idx} className="flex items-start gap-2 mb-2 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" /> <span>{pro}</span>
                    </div>
                  ))}
                </div>
                <div>
                  {product2.cons.map((con, idx) => (
                    <div key={idx} className="flex items-start gap-2 mb-2 text-sm text-gray-700">
                      <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /> <span>{con}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        ) : (p1Slug || p2Slug) ? (
          <div className="mt-12 text-center py-20 bg-white rounded-2xl border border-gray-200">
            <Cpu className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Select a second product</h3>
            <p className="text-gray-500">Please choose two products from the dropdowns above to compare them.</p>
          </div>
        ) : (
          <div className="mt-12 text-center py-20 bg-white rounded-2xl border border-gray-200">
            <Cpu className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to compare</h3>
            <p className="text-gray-500">Select two products from the dropdowns above to see them side-by-side.</p>
          </div>
        )}
      </main>
    </div>
  );
}
