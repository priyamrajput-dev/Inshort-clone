import React from 'react';

export const Loader = () => {
  return (
    <div className="flex justify-center items-center min-h-[200px] w-full">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
    </div>
  );
};

export default Loader;
