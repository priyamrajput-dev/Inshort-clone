import React from 'react';
import { NavLink } from 'react-router-dom';

const categories = ['Business', 'Politics', 'Technology', 'Health', 'Sports'];

export const CategoryFilter = () => {
  return (
    <div className="flex justify-start sm:justify-center items-center gap-3 my-6 py-2 overflow-x-auto scrollbar-none whitespace-nowrap">
      {/* All News Navigation Link */}
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `px-4 py-1.5 rounded-full text-sm font-medium border transition-all active:scale-95 ${
            isActive
              ? 'bg-primary-500 text-white border-primary-500 shadow-sm'
              : 'text-primary-500 border-primary-100 hover:bg-primary-50'
          }`
        }
      >
        All News
      </NavLink>

      {/* Categories Links */}
      {categories.map((cat) => (
        <NavLink
          key={cat}
          to={`/category/${cat.toLowerCase()}`}
          className={({ isActive }) =>
            `px-4 py-1.5 rounded-full text-sm font-medium border transition-all active:scale-95 ${
              isActive
                ? 'bg-primary-500 text-white border-primary-500 shadow-sm'
                : 'text-primary-500 border-primary-100 hover:bg-primary-50'
            }`
          }
        >
          {cat}
        </NavLink>
      ))}
    </div>
  );
};

export default CategoryFilter;
