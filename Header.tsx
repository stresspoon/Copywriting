
import React from 'react';
import { Icon } from './components/common/Icon';

interface HeaderProps {
    onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReset }) => {
  return (
    <header className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div 
          className="flex items-center space-x-2 cursor-pointer"
          onClick={onReset}
        >
          <Icon name="sparkles" className="w-8 h-8 text-purple-400" />
          <h1 className="text-2xl font-bold text-white tracking-tight">
            AI Copy Analyzer
          </h1>
        </div>
        <button className="hidden md:flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold py-2 px-4 border border-gray-600 rounded-lg shadow-md transition-colors duration-300">
            <span>Contact Sales</span>
        </button>
      </div>
    </header>
  );
};