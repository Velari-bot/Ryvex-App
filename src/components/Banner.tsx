import React from 'react';
import { FaCrown, FaExternalLinkAlt, FaSignOutAlt } from 'react-icons/fa';
import { useAuthStore, UserStatus } from '../store/authStore';

const Banner: React.FC = () => {
  const { userStatus, logout } = useAuthStore();

  const handleUpgrade = () => {
    // Open Stripe dashboard or upgrade page in external browser
    if (window.electronAPI) {
      // In a real app, this would open the Stripe billing portal
      console.log('Opening upgrade page...');
    }
  };

  return (
    <div className="bg-transparent border-b border-white/10 px-8 py-4 flex items-center justify-between backdrop-blur-sm relative z-10">
      {/* Left - App Branding */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-[#00AEEF] to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">R</span>
          </div>
          <span className="text-white font-bold text-xl">Ryvex Tweaks</span>
        </div>
        
        {/* PRO Badge */}
        {userStatus === 'PRO' && (
          <div className="flex items-center space-x-2 bg-[#00AEEF]/20 border border-[#00AEEF]/50 px-3 py-1 rounded-full">
            {React.createElement(FaCrown, { className: "text-[#00AEEF] text-sm" })}
            <span className="text-[#00AEEF] font-bold text-sm">PRO</span>
          </div>
        )}
        
        {userStatus === 'FREE' && (
          <div className="flex items-center space-x-2 bg-gray-600/20 border border-gray-500/50 px-3 py-1 rounded-full">
            <span className="text-gray-400 font-semibold text-sm">FREE</span>
          </div>
        )}
      </div>

      {/* Right - Essential Actions */}
      <div className="flex items-center space-x-4">
        <nav className="hidden md:flex items-center space-x-6 text-sm">
          <button className="text-white hover:text-[#00AEEF] transition-colors cursor-pointer">
            Home
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          {userStatus === 'FREE' ? (
            <button
              onClick={handleUpgrade}
              className="bg-gradient-to-r from-[#00AEEF] to-[#0077CC] hover:from-[#0099d4] hover:to-[#005599] text-white font-semibold px-4 py-2 rounded-lg transition-all duration-200 text-sm flex items-center space-x-2"
            >
              <span>Upgrade to Pro</span>
              {React.createElement(FaExternalLinkAlt, { className: "text-xs" })}
            </button>
          ) : (
            <button
              onClick={handleUpgrade}
              className="bg-transparent border border-[#00AEEF]/50 hover:bg-[#00AEEF]/10 text-[#00AEEF] font-semibold px-4 py-2 rounded-lg transition-all duration-200 text-sm flex items-center space-x-2"
            >
              <span>Manage License</span>
              {React.createElement(FaExternalLinkAlt, { className: "text-xs" })}
            </button>
          )}

          <button
            onClick={logout}
            className="bg-transparent border border-gray-500/50 hover:bg-gray-500/20 text-gray-400 hover:text-white font-semibold px-4 py-2 rounded-lg transition-all duration-200 text-sm flex items-center space-x-2"
            title="Logout"
          >
            {React.createElement(FaSignOutAlt, { className: "text-sm" })}
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;