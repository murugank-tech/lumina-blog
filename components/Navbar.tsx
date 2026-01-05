
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Lumina
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">Feed</Link>
            <Link to="/create" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">Create</Link>
            <Link to="/about" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">About</Link>
          </div>
          <div className="flex items-center">
            <Link 
              to="/create" 
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow-md"
            >
              Write Post
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
