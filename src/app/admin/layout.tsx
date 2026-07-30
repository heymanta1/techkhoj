import Link from 'next/link';
import { LayoutDashboard, Package, Tag, List, LogOut } from 'lucide-react';
import { logoutAdmin } from '@/lib/actions/auth';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <span className="text-xl font-bold text-gray-900">TechKhoj Admin</span>
        </div>
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            <li>
              <Link href="/admin" className="flex items-center px-3 py-2 font-medium text-gray-900 hover:bg-gray-100 hover:text-blue-600 rounded-md transition-colors">
                <LayoutDashboard className="w-5 h-5 mr-3 text-gray-700" />
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/admin/products" className="flex items-center px-3 py-2 font-medium text-gray-900 hover:bg-gray-100 hover:text-blue-600 rounded-md transition-colors">
                <Package className="w-5 h-5 mr-3 text-gray-700" />
                Products
              </Link>
            </li>
            <li>
              <Link href="/admin/brands" className="flex items-center px-3 py-2 font-medium text-gray-900 hover:bg-gray-100 hover:text-blue-600 rounded-md transition-colors">
                <Tag className="w-5 h-5 mr-3 text-gray-700" />
                Brands
              </Link>
            </li>
            <li>
              <Link href="/admin/categories" className="flex items-center px-3 py-2 font-medium text-gray-900 hover:bg-gray-100 hover:text-blue-600 rounded-md transition-colors">
                <List className="w-5 h-5 mr-3 text-gray-700" />
                Categories
              </Link>
            </li>
          </ul>
        </nav>
        <div className="p-4 border-t border-gray-200">
          <form action={logoutAdmin}>
            <button type="submit" className="flex items-center w-full px-3 py-2 font-medium text-gray-900 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors">
              <LogOut className="w-5 h-5 mr-3 text-gray-700" />
              Logout
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
          <h1 className="text-xl font-semibold text-gray-800">Admin Dashboard</h1>
          <div className="flex items-center gap-4">
             <span className="text-sm font-medium text-gray-600">Admin User</span>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
