import React from 'react';
import Navbar from '../components/Navbar/Navbar.jsx';
import { Link, useLocation } from 'react-router-dom';

export const AdminLayout = ({ children }) => {
  const location = useLocation();

  const getLinkClass = (path) =>
    `block px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
      location.pathname === path
        ? 'bg-primary-500 text-white shadow-sm'
        : 'text-slate-600 hover:text-primary-500 hover:bg-slate-50'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <div className="flex-grow max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Sidebar Navigation */}
          <aside className="md:col-span-3">
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-4 space-y-1.5">
              <Link to="/dashboard" className={getLinkClass('/dashboard')}>
                Dashboard
              </Link>
              <Link to="/getnews" className={getLinkClass('/getnews')}>
                Articles List
              </Link>
              <Link to="/addnews" className={getLinkClass('/addnews')}>
                Add Article
              </Link>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="md:col-span-9 bg-white border border-slate-100 rounded-2xl shadow-sm p-6 md:p-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
