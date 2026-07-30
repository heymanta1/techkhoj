import { prisma } from '@/lib/prisma';

export default async function AdminDashboard() {
  const productsCount = await prisma.product.count();
  const brandsCount = await prisma.brand.count();
  const categoriesCount = await prisma.category.count();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Products</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{productsCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Brands</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{brandsCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Categories</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{categoriesCount}</p>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <p className="text-gray-500 text-sm">Welcome to the Admin Dashboard. Select an option from the sidebar to start managing your tech product database.</p>
      </div>
    </div>
  );
}
