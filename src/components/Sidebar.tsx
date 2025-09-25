import React from 'react';
import { 
  FaDesktop, 
  FaWifi, 
  FaTachometerAlt, 
  FaCogs, 
  FaGamepad,
  FaHome,
  FaUndo,
  FaFolder,
  FaTrash,
  FaChartBar,
  FaNetworkWired,
  FaMicrochip,
  FaUser,
  FaChevronDown,
  FaCrown,
  FaExternalLinkAlt,
  FaSignOutAlt
} from 'react-icons/fa';
import { useAuthStore } from '../store/authStore';

export type TweakCategory = 'system' | 'network' | 'fps' | 'advanced';

interface SidebarProps {
  activeCategory: TweakCategory | null;
  onCategoryChange: (category: TweakCategory | null) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeCategory, onCategoryChange }) => {
  const { userStatus, logout } = useAuthStore();

  const handleUpgrade = () => {
    console.log('Opening upgrade page...');
  };

  return (
    <div className="w-72 bg-black/60 backdrop-blur-sm border-r border-white/10 h-full flex flex-col relative z-10">
      {/* Top Banner Integration */}
      <div className="bg-transparent border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-ryvex-blue to-ryvex-blue-dark rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">R</span>
          </div>
          <span className="text-white font-bold text-lg">Ryvex Tweaks</span>
        </div>
        
        <div className="flex items-center space-x-2">
          {userStatus === 'PRO' && (
            <div className="flex items-center space-x-1 bg-ryvex-blue/20 border border-ryvex-blue/50 px-2 py-1 rounded-full">
              {React.createElement(FaCrown, { className: "text-ryvex-blue text-xs" })}
              <span className="text-ryvex-blue font-bold text-xs">PRO</span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Actions */}
      <div className="px-6 py-3 border-b border-white/10 flex items-center justify-between text-sm">
        <button className="text-gray-400 hover:text-white transition-colors">Home</button>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleUpgrade}
            className="text-ryvex-blue hover:text-ryvex-blue-hover transition-colors flex items-center space-x-1"
          >
            <span>Manage License</span>
            {React.createElement(FaExternalLinkAlt, { className: "text-xs" })}
          </button>
          <button
            onClick={logout}
            className="text-gray-400 hover:text-white transition-colors flex items-center space-x-1"
          >
            {React.createElement(FaSignOutAlt, { className: "text-xs" })}
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* General Section */}
      <div className="p-4">
        <div className="text-xs text-gray-500 uppercase tracking-wide mb-3 font-semibold">General</div>
        <nav className="space-y-1">
          <button 
            onClick={() => onCategoryChange(null)}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
              !activeCategory 
                ? 'bg-ryvex-blue/20 border-r-2 border-ryvex-blue text-white' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {React.createElement(FaHome, { className: "text-base" })}
            <span className="font-medium">Home</span>
            {!activeCategory && (
              <span className="ml-auto text-xs bg-ryvex-blue text-white px-2 py-0.5 rounded-full font-bold">2</span>
            )}
          </button>
          <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200">
            {React.createElement(FaUndo, { className: "text-base" })}
            <span className="font-medium">System Restore</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200">
            {React.createElement(FaFolder, { className: "text-base" })}
            <span className="font-medium">Resources</span>
          </button>
        </nav>
      </div>

      {/* Tweaks Section */}
      <div className="p-4">
        <div className="text-xs text-gray-500 uppercase tracking-wide mb-3 font-semibold">Tweaks</div>
        <nav className="space-y-1">
          <button 
            onClick={() => onCategoryChange('system')}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
              activeCategory === 'system' 
                ? 'bg-ryvex-blue/20 border-r-2 border-ryvex-blue text-white' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {React.createElement(FaCogs, { className: "text-base" })}
            <span className="font-medium">General</span>
          </button>
          <button 
            onClick={() => onCategoryChange('advanced')}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
              activeCategory === 'advanced' 
                ? 'bg-ryvex-blue/20 border-r-2 border-ryvex-blue text-white' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {React.createElement(FaTrash, { className: "text-base" })}
            <span className="font-medium">Debloating</span>
          </button>
          <button 
            onClick={() => onCategoryChange('fps')}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
              activeCategory === 'fps' 
                ? 'bg-ryvex-blue/20 border-r-2 border-ryvex-blue text-white' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {React.createElement(FaChartBar, { className: "text-base" })}
            <span className="font-medium">Advanced</span>
          </button>
          <button 
            onClick={() => onCategoryChange('network')}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
              activeCategory === 'network' 
                ? 'bg-ryvex-blue/20 border-r-2 border-ryvex-blue text-white' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {React.createElement(FaNetworkWired, { className: "text-base" })}
            <span className="font-medium">Networking</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200">
            {React.createElement(FaMicrochip, { className: "text-base" })}
            <span className="font-medium">BIOS</span>
          </button>
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="mt-auto p-4 border-t border-white/10">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-400">PTU Points:</span>
          <span className="text-white font-bold">1,110</span>
        </div>
        
        <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-200 cursor-pointer">
          <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
            {React.createElement(FaUser, { className: "text-white text-sm" })}
          </div>
          <div className="flex-1">
            <div className="text-white font-medium text-sm">Camden Rose</div>
            <div className="text-gray-400 text-xs">Free Tier</div>
          </div>
          <button className="text-gray-400 hover:text-white transition-colors">
            {React.createElement(FaChevronDown, { className: "text-sm" })}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;