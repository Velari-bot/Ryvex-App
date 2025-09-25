import React from 'react';
import { FaMinus, FaRegSquare, FaTimes } from 'react-icons/fa';

const TitleBar: React.FC = () => {
  const handleMinimize = () => {
    if (window.electronAPI?.window) {
      window.electronAPI.window.minimize();
    }
  };

  const handleMaximize = () => {
    if (window.electronAPI?.window) {
      window.electronAPI.window.maximize();
    }
  };

  const handleClose = () => {
    if (window.electronAPI?.window) {
      window.electronAPI.window.close();
    }
  };

  return (
    <div className="flex items-center justify-between h-10 bg-transparent text-white select-none" style={{ WebkitAppRegion: 'drag' } as React.CSSProperties}>
      {/* App Title - Removed */}
      <div className="flex-1 flex items-center pl-4">
      </div>

      {/* Window Controls */}
      <div className="flex" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
        {/* Minimize Button */}
        <button
          onClick={handleMinimize}
          className="flex items-center justify-center w-12 h-10 text-ryvex-blue hover:text-ryvex-blue-hover hover:bg-white hover:bg-opacity-10 transition-all duration-200 cursor-pointer"
          title="Minimize"
        >
          {React.createElement(FaMinus, { className: "text-sm" })}
        </button>

        {/* Maximize Button */}
        <button
          onClick={handleMaximize}
          className="flex items-center justify-center w-12 h-10 text-ryvex-blue hover:text-ryvex-blue-hover hover:bg-white hover:bg-opacity-10 transition-all duration-200 cursor-pointer"
          title="Maximize"
        >
          {React.createElement(FaRegSquare, { className: "text-sm" })}
        </button>

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="flex items-center justify-center w-12 h-10 text-ryvex-blue hover:text-red-400 hover:bg-red-500 hover:bg-opacity-20 transition-all duration-200 cursor-pointer"
          title="Close"
        >
          {React.createElement(FaTimes, { className: "text-sm" })}
        </button>
      </div>
    </div>
  );
};

export default TitleBar;
