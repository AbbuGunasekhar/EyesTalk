import React, { useState } from 'react';
import { Moon, Sun, Link2, Eye } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, toggleDarkMode }) => {
  const [isConnected, setIsConnected] = useState(false);

  const handleConnect = () => {
    // Simulation of Arduino/Serial connection
    setIsConnected(!isConnected);
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-brand-500 rounded-lg text-white">
                <Eye size={24} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
              EyesTalk
            </span>
          </div>

          {/* Controls Section */}
          <div className="flex items-center space-x-4">
            {/* Connect Button */}
            <button
              onClick={handleConnect}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                isConnected
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800'
                  : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 border border-transparent hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <Link2 size={16} className={isConnected ? "animate-pulse" : ""} />
              <span>{isConnected ? 'Connected' : 'Connect'}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
