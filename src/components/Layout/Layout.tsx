import React, { useState } from 'react';
import Navigation from './Navigation';
import { Menu, X, TrendingUp } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      <Navigation isOpen={isSidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700 sticky top-0 z-30">
          <div className="flex items-center justify-between p-4 h-20">
            <div className="flex items-center space-x-3">
              <TrendingUp className="text-blue-600 dark:text-blue-400" size={32} />
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight text-gray-900 dark:text-gray-100">Gestión</span>
                <span className="text-lg font-bold leading-tight text-gray-900 dark:text-gray-100">Peña</span>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
