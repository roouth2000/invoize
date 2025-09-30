import React from 'react';
import logo from '../assets/citrus-fruit-bunch.jpg';

export default function Categories() {
  const categories = new Array(40).fill({ name: 'gdzds', image: logo });

  return (
    <div className='p-5'>
      <h1 className='font-bold dark:text-white text-xl mb-4'>Category Management</h1>
      <div className='flex flex-wrap gap-4 justify-start'>
        {categories.map((category, index) => (
          <div key={index} className='w-25 h-30 dark:bg-gray-800 dark:border-gray-700 bg-base-100 shadow-lg rounded-lg flex flex-col items-center justify-center p-4'>
            <img src={category.image} alt='Category' className='w-12 h-12 rounded-full object-cover' />
            <h2 className='mt-2 text-sm font-semibold dark:text-gray-400'>{category.name || 'Unnamed Category'}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
