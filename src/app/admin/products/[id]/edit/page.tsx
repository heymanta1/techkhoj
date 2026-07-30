import { prisma } from '@/lib/prisma';
import { updateProduct } from '@/lib/actions/products';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const product = await prisma.product.findUnique({
    where: { id },
    include: { images: true }
  });

  if (!product) {
    notFound();
  }

  const brands = await prisma.brand.findMany({ orderBy: { name: 'asc' } });
  const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });

  const primaryImage = product.images.find(img => img.isPrimary) || product.images[0];

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="flex items-center gap-4">
        <Link href="/admin/products" className="p-2 text-gray-500 hover:text-gray-900 bg-white rounded-full border border-gray-200 shadow-sm">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h2 className="text-2xl font-semibold text-gray-900">Edit Product</h2>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <form action={updateProduct.bind(null, id)} className="space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
              <input type="text" name="name" defaultValue={product.name} required className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Brand *</label>
              <select name="brandId" defaultValue={product.brandId} required className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5 bg-white">
                <option value="">Select a brand...</option>
                {brands.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
              <select name="categoryId" defaultValue={product.categoryId} required className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5 bg-white">
                <option value="">Select a category...</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Price (NPR) *</label>
              <input type="number" step="0.01" name="currentPrice" defaultValue={product.currentPrice} required className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Primary Image URL</label>
              <input type="url" name="imageUrl" defaultValue={primaryImage?.url || ''} className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5" />
            </div>
            
            <div className="flex items-center space-x-6 mt-6">
              <label className="flex items-center space-x-2">
                <input type="checkbox" name="isPublished" defaultChecked={product.isPublished} className="rounded text-blue-600 focus:ring-blue-500 h-5 w-5" />
                <span className="text-sm font-medium text-gray-700">Published</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" name="isFeatured" defaultChecked={product.isFeatured} className="rounded text-blue-600 focus:ring-blue-500 h-5 w-5" />
                <span className="text-sm font-medium text-gray-700">Featured (Carousel)</span>
              </label>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Short Description *</label>
              <textarea name="shortDescription" defaultValue={product.shortDescription} required rows={2} className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5"></textarea>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Description</label>
              <textarea name="fullDescription" defaultValue={product.fullDescription} rows={5} className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5"></textarea>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Key Features (comma separated)</label>
              <input type="text" name="keyFeatures" defaultValue={product.keyFeatures.join(', ')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5" />
            </div>

            <div className="col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Pros (comma separated)</label>
              <input type="text" name="pros" defaultValue={product.pros.join(', ')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5" />
            </div>

            <div className="col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Cons (comma separated)</label>
              <input type="text" name="cons" defaultValue={product.cons.join(', ')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5" />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Specifications (Valid JSON)</label>
              <textarea name="specifications" defaultValue={JSON.stringify(product.specifications, null, 2)} rows={4} className="w-full font-mono text-sm rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5"></textarea>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              Update Product
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
