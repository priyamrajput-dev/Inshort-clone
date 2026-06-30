import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';

export const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();
  const logoUrl = 'https://assets.inshorts.com/website_assets/images/logo_inshorts.png';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-100 transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
        {/* Left Section: Logo & Home Link */}
        <div className="flex items-center gap-6">
          <img
            src={logoUrl}
            alt="Inshorts Clone"
            onClick={() => navigate('/')}
            className="h-10 cursor-pointer object-contain hover:opacity-90 active:scale-95 transition-all"
          />
          <Link
            to="/"
            className="hidden sm:inline-block text-sm font-semibold text-slate-600 hover:text-primary-500 transition-colors"
          >
            Home
          </Link>
        </div>

        {/* Right Section: Auth Action Controllers */}
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <span className="hidden sm:inline text-xs font-semibold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                Hello, {user?.username}
              </span>
              <Link
                to="/dashboard"
                className="text-sm font-semibold text-slate-700 hover:text-primary-500 transition-colors px-2 py-1"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="text-xs font-bold text-rose-600 border border-rose-200 hover:bg-rose-50 px-3.5 py-2 rounded-full transition-all active:scale-95"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-semibold text-slate-600 hover:text-primary-500 transition-colors px-3 py-2"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="text-sm font-bold text-white bg-primary-500 hover:bg-primary-600 shadow-sm hover:shadow px-4 py-2 rounded-full transition-all active:scale-95"
              >
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
