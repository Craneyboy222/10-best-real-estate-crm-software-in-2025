import React from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

interface MenuProps {
  items: { label: string; path: string }[];
  className?: string;
}

const Menu: React.FC<MenuProps> = ({ items, className }) => {
  return (
    <ul className={clsx('flex flex-col space-y-2', className)}>
      {items.map((item, index) => (
        <li key={index}>
          <Link
            to={item.path}
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default Menu;