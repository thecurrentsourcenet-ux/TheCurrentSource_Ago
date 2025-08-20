import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { categories } from '../../data/categories';
import CategoryDropdown from './CategoryDropdown';

interface MainNavProps {
  className?: string;
}

export default function MainNav({ className = '' }: MainNavProps) {
  const location = useLocation();

  return (
    <nav className={`hidden lg:flex items-center space-x-6 ${className}`}>
      {categories.map((category) => (
        <CategoryDropdown key={category.id} category={category} />
      ))}
    </nav>
  );
}