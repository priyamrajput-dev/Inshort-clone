import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-[70vh] text-center p-6">
      <h1 className="text-9xl font-extrabold text-slate-200 mb-3 select-none">
        404
      </h1>
      <h2 className="text-3xl font-bold text-slate-800 tracking-tight mb-2">
        Page Not Found
      </h2>
      <p className="text-slate-400 max-w-md mb-8 text-sm md:text-base leading-relaxed">
        The link you followed might be broken, or the page may have been removed. Go back to the news updates homepage.
      </p>
      <Link
        to="/"
        className="font-bold text-white bg-primary-500 hover:bg-primary-600 shadow-md hover:shadow-lg px-8 py-3 rounded-full transition-all active:scale-95"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default NotFound;
