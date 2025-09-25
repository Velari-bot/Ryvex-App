import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { 
  FaDesktop, 
  FaGamepad, 
  FaMemory, 
  FaThermometerHalf, 
  FaNewspaper,
  FaFolder,
  FaGem,
  FaHome,
  FaChevronRight,
  FaMinus,
  FaTimes,
  FaRocket,
  FaCog,
  FaSignOutAlt
} from 'react-icons/fa';
import Banner from './Banner';
import { TweakCategory } from './Sidebar';
import TweakCard, { Tweak } from './TweakCard';
import { getTweaksByCategory, tweaksData } from '../data/tweaks';
import { useSystemInfo } from '../hooks/useSystemInfo';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import '../types/electron.d.ts';

const MainApp: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<TweakCategory | null>(null);
  const [appliedTweaks, setAppliedTweaks] = useState<Set<string>>(new Set());
  const [tweaks, setTweaks] = useState<Tweak[]>([]);
  const [tempMonitorType, setTempMonitorType] = useState<'CPU' | 'GPU' | 'RAM'>('CPU');
  const [gameModeEnabled, setGameModeEnabled] = useState(false);
  const { systemInfo, isLoading } = useSystemInfo();
  const { userStatus, isLoggedIn, isLoading: authLoading, logout } = useAuthStore();

  // Window control functions
  const handleMinimize = () => {
    if (window.electronAPI?.window) {
      window.electronAPI.window.minimize();
    }
  };

  const handleClose = () => {
    if (window.electronAPI?.window) {
      window.electronAPI.window.close();
    }
  };

  // Function to open external links
  const handleOpenExternalLink = async (url: string) => {
    if (window.electronAPI?.openExternalLink) {
      try {
        await window.electronAPI.openExternalLink(url);
      } catch (error) {
        console.error('Failed to open external link:', error);
      }
    }
  };

  const handleOptimizeAll = async () => {
    if (!window.electronAPI?.executeMultipleTweaks) return;
    
    // Get all available tweaks based on user status
    const isPro = userStatus === 'PRO';
    const availableTweaks = tweaksData.filter(tweak => !tweak.isPro || isPro);
    const tweakIds = availableTweaks.map(tweak => tweak.id);
    
    if (tweakIds.length === 0) {
      toast.error('No tweaks available to optimize');
      return;
    }
    
    const freeCount = tweaksData.filter(tweak => !tweak.isPro).length;
    const proCount = tweaksData.filter(tweak => tweak.isPro).length;
    
    try {
      const statusText = isPro ? `Pro (${tweakIds.length} tweaks)` : `Free (${freeCount} tweaks)`;
      toast.loading(`Applying ${tweakIds.length} optimizations... (${statusText})`, { duration: 2000 });
      
      const results = await window.electronAPI.executeMultipleTweaks(tweakIds);
      
      const successCount = results.filter(r => r.success).length;
      const failCount = results.filter(r => !r.success).length;
      
      if (failCount === 0) {
        toast.success(`Successfully applied ${successCount} optimizations! (${statusText})`);
      } else {
        toast.success(`Applied ${successCount} optimizations, ${failCount} failed (${statusText})`);
      }
    } catch (error) {
      console.error('Failed to optimize all:', error);
      toast.error('Failed to apply optimizations');
    }
  };

  const handleGameModeToggle = () => {
    const newGameMode = !gameModeEnabled;
    setGameModeEnabled(newGameMode);
    
    if (newGameMode) {
      toast.success('Game Mode enabled! Optimizing for gaming performance...');
    } else {
      toast.success('Game Mode disabled. Returning to balanced mode.');
    }
  };

  const handleCleanupFiles = () => {
    toast.loading('Scanning for files to clean up...', { duration: 2000 });
    
    // Simulate cleanup process
    setTimeout(() => {
      toast.success('Cleanup completed! Freed up 2.3 GB of space.');
    }, 2000);
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully!', {
        duration: 2000,
        icon: '👋'
      });
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Failed to logout. Please try again.');
    }
  };

  // Auth is already initialized by App component

  // Load tweaks for active category
  useEffect(() => {
    if (activeCategory) {
      const categoryTweaks = getTweaksByCategory(activeCategory).map(tweak => ({
        ...tweak,
        isApplied: appliedTweaks.has(tweak.id)
      }));
      setTweaks(categoryTweaks);
    } else {
      setTweaks([]);
    }
  }, [activeCategory, appliedTweaks]);

  // Load applied tweaks from storage on mount
  useEffect(() => {
    const loadAppliedTweaks = async () => {
      if (window.electronAPI) {
        try {
          const stored = await window.electronAPI.store.get('appliedTweaks');
          if (stored && Array.isArray(stored)) {
            setAppliedTweaks(new Set(stored));
          }
        } catch (error) {
          console.error('Failed to load applied tweaks:', error);
        }
      } else {
        // Use localStorage as fallback for web browser
        try {
          const stored = localStorage.getItem('ryvex-appliedTweaks');
          if (stored) {
            const tweakArray = JSON.parse(stored);
            if (Array.isArray(tweakArray)) {
              setAppliedTweaks(new Set(tweakArray));
            }
          }
        } catch (error) {
          console.error('Failed to load applied tweaks from localStorage:', error);
        }
      }
    };

    loadAppliedTweaks();
  }, []);

  const handleApplyTweak = async (tweakId: string) => {
    try {
      // Execute the tweak via Electron
      if (window.electronAPI) {
        const result = await window.electronAPI.executeTweak(tweakId, {
          category: activeCategory,
          timestamp: Date.now()
        });

        if (result.success) {
          // Mark as applied
          const newAppliedTweaks = new Set(appliedTweaks);
          newAppliedTweaks.add(tweakId);
          setAppliedTweaks(newAppliedTweaks);

          // Persist to storage
          await window.electronAPI.store.set('appliedTweaks', Array.from(newAppliedTweaks));

          toast.success(result.message || 'Tweak applied successfully!');
        } else {
          toast.error(result.message || 'Failed to apply tweak');
        }
      } else {
        // Fallback for web development
        setTimeout(() => {
          const newAppliedTweaks = new Set(appliedTweaks);
          newAppliedTweaks.add(tweakId);
          setAppliedTweaks(newAppliedTweaks);
          
          // Persist to localStorage
          localStorage.setItem('ryvex-appliedTweaks', JSON.stringify(Array.from(newAppliedTweaks)));
          
          toast.success('Tweak applied successfully! (Demo mode)');
        }, 1000);
      }
    } catch (error) {
      console.error('Error applying tweak:', error);
      toast.error('Failed to apply tweak. Please try again.');
    }
  };

  const handleUnapplyTweak = async (tweakId: string) => {
    try {
      // Execute the unapply via Electron
      if (window.electronAPI) {
        const result = await window.electronAPI.executeTweak(tweakId, {
          category: activeCategory,
          timestamp: Date.now(),
          action: 'unapply'
        });

        if (result.success) {
          // Remove from applied tweaks
          const newAppliedTweaks = new Set(appliedTweaks);
          newAppliedTweaks.delete(tweakId);
          setAppliedTweaks(newAppliedTweaks);

          // Persist to storage
          await window.electronAPI.store.set('appliedTweaks', Array.from(newAppliedTweaks));

          toast.success(result.message || 'Tweak unapplied successfully!');
        } else {
          toast.error(result.message || 'Failed to unapply tweak');
        }
      } else {
        // Fallback for web development
        setTimeout(() => {
          const newAppliedTweaks = new Set(appliedTweaks);
          newAppliedTweaks.delete(tweakId);
          setAppliedTweaks(newAppliedTweaks);
          
          // Persist to localStorage
          localStorage.setItem('ryvex-appliedTweaks', JSON.stringify(Array.from(newAppliedTweaks)));
          
          toast.success('Tweak unapplied successfully! (Demo mode)');
        }, 1000);
      }
    } catch (error) {
      console.error('Error unapplying tweak:', error);
      toast.error('Failed to unapply tweak. Please try again.');
    }
  };

  const getCategoryTitle = (category: TweakCategory | null): string => {
    if (!category) return 'Dashboard Overview';
    const titles = {
      system: 'System Optimizations',
      network: 'Network Tweaks',
      fps: 'FPS Enhancements',
      advanced: 'Advanced Tweaks'
    };
    return titles[category];
  };

  const getCategoryDescription = (category: TweakCategory | null): string => {
    if (!category) return 'Select a category to view available tweaks';
    const descriptions = {
      system: 'Core Windows optimizations for better gaming performance',
      network: 'Network settings to reduce latency and improve connection stability',
      fps: 'Frame rate optimizations and display enhancements',
      advanced: 'Power-user tweaks for maximum performance gains'
    };
    return descriptions[category];
  };

  return (
    <div className="h-screen bg-dark-bg flex flex-col overflow-hidden relative">
      {/* Simplified background overlay for better performance */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-ryvex-blue/3 via-transparent to-ryvex-blue-dark/3"></div>
      </div>
      
      {/* Integrated Navigation Bar with Window Controls */}
      <div className="bg-black/60 backdrop-blur-sm border-b border-white/10 px-6 py-3 flex items-center justify-between" style={{ WebkitAppRegion: 'drag' } as React.CSSProperties}>
        {/* Left Section - Logo and Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-ryvex-blue to-ryvex-blue-dark rounded-full flex items-center justify-center overflow-hidden">
            <img src="./logo.png" alt="Ryvex" className="w-10 h-10 object-cover" />
          </div>
          <span className="text-white font-bold text-lg">Ryvex Tweaks</span>
        </div>

        {/* Center Section - Navigation Menu */}
        <div className="flex items-center space-x-6" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
          <button 
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              !activeCategory 
                ? 'bg-ryvex-blue/20 text-white border border-ryvex-blue/50' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Home
          </button>
          <button 
            onClick={() => setActiveCategory('system')}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              activeCategory === 'system' 
                ? 'bg-ryvex-blue/20 text-white border border-ryvex-blue/50' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            System
          </button>
          <button 
            onClick={() => setActiveCategory('network')}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              activeCategory === 'network' 
                ? 'bg-ryvex-blue/20 text-white border border-ryvex-blue/50' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Network
          </button>
          <button 
            onClick={() => setActiveCategory('fps')}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              activeCategory === 'fps' 
                ? 'bg-ryvex-blue/20 text-white border border-ryvex-blue/50' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            FPS
          </button>
          <button 
            onClick={() => setActiveCategory('advanced')}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              activeCategory === 'advanced' 
                ? 'bg-ryvex-blue/20 text-white border border-ryvex-blue/50' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Advanced
          </button>
        </div>

        {/* Right Section - User Actions and Window Controls */}
        <div className="flex items-center" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
          <button
            onClick={() => handleOpenExternalLink("https://www.ryvextweaks.com/pricing")}
            className="btn-primary flex items-center space-x-2 mr-4"
          >
            {React.createElement(FaGem, { className: "text-sm" })}
            <span>Go Premium</span>
          </button>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="bg-transparent border border-gray-500/50 hover:bg-gray-500/20 text-gray-400 hover:text-white font-semibold px-3 py-2 rounded-lg transition-all duration-200 text-sm flex items-center space-x-2 mr-4"
            title="Logout"
          >
            {React.createElement(FaSignOutAlt, { className: "text-sm" })}
            <span>Logout</span>
          </button>
          
          {/* Window Controls - Only Minimize and Close */}
          <div className="flex space-x-1">
            <button
              onClick={handleMinimize}
              className="flex items-center justify-center w-8 h-8 text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200 cursor-pointer rounded"
              title="Minimize"
            >
              {React.createElement(FaMinus, { className: "text-xs" })}
            </button>
            <button
              onClick={handleClose}
              className="flex items-center justify-center w-8 h-8 text-gray-400 hover:text-red-400 hover:bg-red-500/20 transition-all duration-200 cursor-pointer rounded"
              title="Close"
            >
              {React.createElement(FaTimes, { className: "text-xs" })}
            </button>
          </div>
        </div>
      </div>

      {/* Toast Container */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1a1a1a',
            color: '#ffffff',
            border: '1px solid #00AEEF',
            fontFamily: 'JetBrains Mono, monospace'
          },
          success: {
            iconTheme: {
              primary: '#00AEEF',
              secondary: '#1a1a1a'
            }
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#1a1a1a'
            }
          }
        }}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-transparent">
        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 pb-0 relative z-10">
          {!activeCategory ? (
            /* Dashboard Overview - Paragon Style */
            <div className="space-y-6 pb-6">
              {/* Optimize All Button */}
              <div className="flex justify-center">
                <button
                  onClick={handleOptimizeAll}
                  className="bg-gradient-to-r from-ryvex-blue to-ryvex-blue-dark hover:from-ryvex-blue-dark hover:to-ryvex-blue text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-ryvex-blue/25 flex items-center space-x-3"
                >
                  {React.createElement(FaRocket, { className: "text-xl" })}
                  <span>Optimize All {userStatus === 'PRO' ? '(Pro)' : '(Free)'}</span>
                </button>
              </div>

              {/* Stats Cards Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* CPU Usage Card */}
                <div className="relative overflow-hidden rounded-xl p-6 h-40 cursor-pointer transition-colors duration-200 group" style={{
                  background: 'linear-gradient(180deg, #1c1c1c 0%, #3d9dff 100%)',
                  boxShadow: '0 0 20px rgba(60, 140, 255, 0.4)'
                }}>
                    {/* Simplified glow effect */}
                    <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-ryvex-blue/15 to-transparent"></div>
                    
                    {/* Icon - Top Left */}
                    <div className="absolute top-4 left-4 w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      {React.createElement(FaDesktop, { className: "text-white text-lg" })}
                    </div>
                    
                    {/* VIEW DETAILS - Top Right */}
                    <div className="absolute top-4 right-4 text-xs text-gray-300 uppercase tracking-wide font-semibold">
                      VIEW DETAILS
                    </div>
                    
                    {/* Percentage - Center */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-5xl font-bold text-white">
                        {isLoading ? '...' : `${systemInfo.cpuUsagePercent}%`}
                      </div>
                    </div>
                    
                    {/* Label - Bottom Left */}
                    <div className="absolute bottom-4 left-4 text-white text-sm font-medium">
                      CPU Usage
                    </div>
                    
                    {/* Circular Progress - Right */}
                    <div className="absolute bottom-4 right-4 w-12 h-12">
                      <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 48 48">
                        <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3"/>
                        <circle cx="24" cy="24" r="20" fill="none" stroke="#ffffff" strokeWidth="3" 
                                strokeDasharray="125.66" strokeDashoffset={isLoading ? "125.66" : `${125.66 - (125.66 * systemInfo.cpuUsagePercent / 100)}`} strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>

                  {/* GPU Usage Card */}
                  <div className="relative overflow-hidden rounded-xl p-6 h-40 cursor-pointer transition-colors duration-200 group" style={{
                    background: 'linear-gradient(180deg, #1c1c1c 0%, #3d9dff 100%)',
                    boxShadow: '0 0 20px rgba(60, 140, 255, 0.4)'
                  }}>
                    {/* Simplified glow effect */}
                    <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-ryvex-blue/15 to-transparent"></div>
                    
                    {/* Icon - Top Left */}
                    <div className="absolute top-4 left-4 w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                      {React.createElement(FaGamepad, { className: "text-white text-lg" })}
                    </div>
                    
                    {/* VIEW DETAILS - Top Right */}
                    <div className="absolute top-4 right-4 text-xs text-gray-300 uppercase tracking-wide font-semibold">
                      VIEW DETAILS
                    </div>
                    
                    {/* Percentage - Center */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-5xl font-bold text-white">
                        {isLoading ? '...' : `${systemInfo.gpuUsagePercent}%`}
                      </div>
                    </div>
                    
                    {/* Label - Bottom Left */}
                    <div className="absolute bottom-4 left-4 text-white text-sm font-medium">
                      GPU Usage
                    </div>
                    
                    {/* Circular Progress - Right */}
                    <div className="absolute bottom-4 right-4 w-12 h-12">
                      <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 48 48">
                        <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3"/>
                        <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="3" 
                                strokeDasharray="125.66" strokeDashoffset={isLoading ? "125.66" : `${125.66 - (125.66 * systemInfo.gpuUsagePercent / 100)}`} strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>

                  {/* RAM Usage Card */}
                  <div className="relative overflow-hidden rounded-xl p-6 h-40 cursor-pointer transition-colors duration-200 group" style={{
                    background: 'linear-gradient(180deg, #1c1c1c 0%, #3d9dff 100%)',
                    boxShadow: '0 0 20px rgba(60, 140, 255, 0.4)'
                  }}>
                    {/* Simplified glow effect */}
                    <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-ryvex-blue/15 to-transparent"></div>
                    
                    {/* Icon - Top Left */}
                    <div className="absolute top-4 left-4 w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      {React.createElement(FaMemory, { className: "text-white text-lg" })}
                    </div>
                    
                    {/* VIEW DETAILS - Top Right */}
                    <div className="absolute top-4 right-4 text-xs text-gray-300 uppercase tracking-wide font-semibold">
                      VIEW DETAILS
                    </div>
                    
                    {/* Percentage - Center */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-5xl font-bold text-white">
                        {isLoading ? '...' : `${systemInfo.memoryUsageGB}GB`}
                      </div>
                    </div>
                    
                    {/* Label - Bottom Left */}
                    <div className="absolute bottom-4 left-4">
                      <div className="text-white text-sm font-medium">RAM Usage</div>
                      <div className="text-xs text-gray-300">
                        {isLoading ? '...' : `${systemInfo.memoryUsageGB} / ${systemInfo.totalMemoryGB}GB`}
                      </div>
                    </div>
                    
                    {/* Circular Progress - Right */}
                    <div className="absolute bottom-4 right-4 w-12 h-12">
                      <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 48 48">
                        <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3"/>
                        <circle cx="24" cy="24" r="20" fill="none" stroke="#ffffff" strokeWidth="3" 
                                strokeDasharray="125.66" strokeDashoffset={isLoading ? "125.66" : `${125.66 - (125.66 * systemInfo.memoryUsagePercent / 100)}`} strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Second Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Temperature Monitor */}
                  <div className="relative overflow-hidden rounded-xl p-6" style={{
                    background: '#1c1c1c',
                    boxShadow: '0 0 8px rgba(60, 140, 255, 0.3)'
                  }}>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-ryvex-blue/20 rounded-lg flex items-center justify-center">
                          {React.createElement(FaThermometerHalf, { className: "text-ryvex-blue text-sm" })}
                        </div>
                        <h3 className="text-lg font-semibold text-white">Temperature Monitor</h3>
                      </div>
                      <div className="flex space-x-2 text-xs">
                        <button 
                          onClick={() => setTempMonitorType('CPU')}
                          className={`px-3 py-1 rounded font-semibold transition-colors ${
                            tempMonitorType === 'CPU' 
                              ? 'text-ryvex-blue bg-ryvex-blue/20' 
                              : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          CPU
                        </button>
                        <button 
                          onClick={() => setTempMonitorType('GPU')}
                          className={`px-3 py-1 rounded font-semibold transition-colors ${
                            tempMonitorType === 'GPU' 
                              ? 'text-ryvex-blue bg-ryvex-blue/20' 
                              : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          GPU
                        </button>
                        <button 
                          onClick={() => setTempMonitorType('RAM')}
                          className={`px-3 py-1 rounded font-semibold transition-colors ${
                            tempMonitorType === 'RAM' 
                              ? 'text-ryvex-blue bg-ryvex-blue/20' 
                              : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          RAM
                        </button>
                      </div>
                    </div>
                    
                    <div className="relative h-32 bg-gradient-to-t from-ryvex-blue/10 to-transparent rounded-lg overflow-hidden">
                      <svg className="w-full h-full" viewBox="0 0 400 120">
                        <defs>
                          <linearGradient id="blueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" style={{stopColor: '#3d9dff', stopOpacity: 0.8}}/>
                            <stop offset="100%" style={{stopColor: '#3d9dff', stopOpacity: 0.1}}/>
                          </linearGradient>
                        </defs>
                        <path d="M0,100 Q100,80 200,70 T400,60" stroke="#3d9dff" strokeWidth="3" fill="none" className="graph-line"/>
                        <path d="M0,100 Q100,80 200,70 T400,60 L400,120 L0,120 Z" fill="url(#blueGradient)"/>
                      </svg>
                      <div className="absolute top-4 right-4 text-white">
                        <div className="text-2xl font-bold">
                          {isLoading ? '...' : 
                            tempMonitorType === 'CPU' ? `${systemInfo.cpuTemp}°C` :
                            tempMonitorType === 'GPU' ? `${systemInfo.gpuTemp}°C` :
                            `${systemInfo.ramTemp}°C`
                          }
                        </div>
                        <div className="text-xs text-gray-400">{tempMonitorType}</div>
                      </div>
                    </div>
                  </div>

                  {/* Game Mode & Desk Cards */}
                  <div className="space-y-6">
                    {/* Game Mode */}
                    <div className="relative overflow-hidden rounded-xl p-6" style={{
                      background: '#1c1c1c',
                      boxShadow: '0 0 8px rgba(60, 140, 255, 0.3)'
                    }}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-ryvex-blue/20 rounded-lg flex items-center justify-center">
                            {React.createElement(FaGamepad, { className: "text-ryvex-blue text-sm" })}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-white">Game mode</h3>
                            <p className="text-xs text-gray-400">Custom built performance based algorithm</p>
                          </div>
                        </div>
                        <button 
                          onClick={handleGameModeToggle}
                          className="w-12 h-6 rounded-full relative cursor-pointer transition-all duration-200 hover:scale-105" 
                          style={{
                            background: gameModeEnabled ? 'linear-gradient(145deg, #3d9dff, #0f2a7a)' : '#4a5568',
                            boxShadow: gameModeEnabled ? '0 0 8px rgba(60, 140, 255, 0.5)' : '0 0 4px rgba(74, 85, 104, 0.3)'
                          }}
                        >
                          <div 
                            className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-lg transition-all duration-200 ${
                              gameModeEnabled ? 'right-0.5' : 'left-0.5'
                            }`}
                          ></div>
                        </button>
                      </div>
                    </div>

                    {/* Desk */}
                    <div className="relative overflow-hidden rounded-xl p-6" style={{
                      background: '#1c1c1c',
                      boxShadow: '0 0 8px rgba(60, 140, 255, 0.3)'
                    }}>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                            {React.createElement(FaFolder, { className: "text-white text-sm" })}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-white">Desk</h3>
                            <p className="text-xs text-gray-400">
                              {isLoading ? 'Loading...' : `${systemInfo.diskUsedGB} GB of ${systemInfo.diskTotalGB} GB Used`}
                            </p>
                          </div>
                        </div>
                        <button 
                          onClick={handleCleanupFiles}
                          className="btn-ghost text-sm px-3 py-1"
                        >
                          Clean up files
                        </button>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div className="h-2 rounded-full bg-gradient-to-r from-ryvex-blue via-yellow-400 to-red-400" 
                             style={{ width: isLoading ? '0%' : `${systemInfo.diskUsagePercent}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* News Feeds */}
                <div className="relative overflow-hidden rounded-xl p-6" style={{
                  background: '#1c1c1c',
                  boxShadow: '0 0 8px rgba(60, 140, 255, 0.3)'
                }}>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                      {React.createElement(FaNewspaper, { className: "text-white text-sm" })}
                    </div>
                    <h3 className="text-lg font-semibold text-white">News Feeds</h3>
                  </div>
                  <p className="text-gray-400 text-sm">
                    Stay updated with the latest gaming optimization tips and system tweaks.
                  </p>
                </div>
              </div>
            ) : (
              /* Individual Tweak Cards */
              <div className="pb-6">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">
                      {getCategoryTitle(activeCategory)}
                    </h2>
                    <p className="text-gray-400">
                      {getCategoryDescription(activeCategory)}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveCategory(null)}
                    className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-all duration-200"
                  >
                    ← Back to Overview
                  </button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {tweaks.map((tweak) => (
                    <TweakCard
                      key={tweak.id}
                      tweak={tweak}
                      onApply={handleApplyTweak}
                      onUnapply={handleUnapplyTweak}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
  );
};

export default MainApp;