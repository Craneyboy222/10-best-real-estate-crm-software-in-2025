import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav>
      <ul className="flex space-x-4">
        <li><Link className="hover:underline" to="/">Home</Link></li>
        <li><Link className="hover:underline" to="/favorites">Favorites</Link></li>
        <li><Link className="hover:underline" to="/dashboard">Dashboard</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;