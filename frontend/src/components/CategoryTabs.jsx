import React from 'react';
import { Button } from './ui/button';
import { mockCategories } from '../data/mockData';

const CategoryTabs = ({ selectedCategory, onCategorySelect }) => {
  return (
    <div className="flex space-x-3 py-4 px-6 overflow-x-auto scrollbar-hide">
      {mockCategories.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? "default" : "secondary"}
          size="sm"
          className={`whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-all ${
            selectedCategory === category
              ? 'bg-black text-white hover:bg-gray-800'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          onClick={() => onCategorySelect(category)}
        >
          {category}
        </Button>
      ))}
    </div>
  );
};

export default CategoryTabs;