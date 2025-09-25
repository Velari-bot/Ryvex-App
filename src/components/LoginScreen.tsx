import React, { useState, useEffect } from 'react';
import { FaEnvelope, FaLock, FaGamepad, FaRocket, FaSpinner, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useAuthStore } from '../store/authStore';
import TitleBar from './TitleBar';
import toast from 'react-hot-toast';

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [displayName, setDisplayName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { loginWithEmail, createAccount, useFreeVersion } = useAuthStore();

  // Handle Enter key press
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && email.trim() && password.trim() && !isLoading) {
        handleSubmit();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [email, password, isLoading]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!email.trim() || !password.trim()) {
      toast.error('Please enter both email and password');
      return;
    }

    if (!isLoginMode && !displayName.trim()) {
      toast.error('Please enter a display name');
      return;
    }

    setIsLoading(true);

    try {
      let result;
      
      if (isLoginMode) {
        result = await loginWithEmail(email, password);
      } else {
        result = await createAccount(email, password, displayName);
      }
      
      if (result.success) {
        toast.success(result.message, {
          duration: 3000,
          icon: '🚀'
        });
      } else {
        toast.error(result.message, {
          duration: 4000
        });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Network error occurred';
      toast.error(errorMessage, {
        duration: 4000
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseFree = async () => {
    try {
      setIsLoading(true);
      await useFreeVersion();
      toast.success('Welcome to Ryvex Free!', {
        duration: 3000,
        icon: '🎯'
      });
    } catch (error) {
      console.error('Free version error:', error);
      toast.error('Failed to start free version. Please try again.', {
        duration: 4000
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] flex flex-col">
      {/* Custom Title Bar */}
      <TitleBar />
      
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="inline-block w-16 h-16 bg-gradient-to-r from-ryvex-blue to-blue-600 rounded-full mb-4 shadow-2xl overflow-hidden">
            <img 
              src="./logo.png" 
              alt="Ryvex Logo" 
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement?.classList.add('flex', 'items-center', 'justify-center');
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            {React.createElement(FaGamepad, { className: "text-2xl text-white hidden" })}
          </div>
          
          {/* Headline */}
          <h1 className="text-2xl font-bold text-white mb-6">
            Unlock Your Gaming Potential
          </h1>
        </div>

        {/* Login Form */}
        <div className="bg-white bg-opacity-5 backdrop-blur-sm border border-white border-opacity-10 rounded-2xl p-6 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Display Name Input (only for signup) */}
            {!isLoginMode && (
              <div>
                <label htmlFor="displayName" className="block text-white text-sm font-semibold mb-2">
                  Display Name
                </label>
                <input
                  id="displayName"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-gray-900 bg-opacity-80 border-2 border-gray-600 focus:border-ryvex-blue text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-ryvex-blue focus:ring-opacity-50 transition-all duration-300"
                  disabled={isLoading}
                  autoFocus
                />
              </div>
            )}

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-white text-sm font-semibold mb-2">
                Email Address
              </label>
              <div className="relative">
                {React.createElement(FaEnvelope, { 
                  className: "absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" 
                })}
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-gray-900 bg-opacity-80 border-2 border-gray-600 focus:border-ryvex-blue text-white pl-12 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-ryvex-blue focus:ring-opacity-50 transition-all duration-300"
                  disabled={isLoading}
                  autoFocus={isLoginMode}
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-white text-sm font-semibold mb-2">
                Password
              </label>
              <div className="relative">
                {React.createElement(FaLock, { 
                  className: "absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" 
                })}
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-gray-900 bg-opacity-80 border-2 border-gray-600 focus:border-ryvex-blue text-white pl-12 pr-12 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-ryvex-blue focus:ring-opacity-50 transition-all duration-300"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? React.createElement(FaEyeSlash) : React.createElement(FaEye)}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || !email.trim() || !password.trim()}
              className={`w-full bg-gradient-to-r from-ryvex-blue to-blue-600 hover:from-ryvex-blue-hover hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ${
                isLoading ? 'cursor-wait opacity-75' : ''
              } ${!email.trim() || !password.trim() ? 'cursor-not-allowed opacity-50' : 'hover:shadow-xl hover:shadow-ryvex-blue/30'}`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-3">
                  {React.createElement(FaSpinner, { className: "text-xl animate-spin" })}
                  <span>{isLoginMode ? 'Signing In...' : 'Creating Account...'}</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-3">
                  {React.createElement(FaRocket, { className: "text-xl" })}
                  <span>{isLoginMode ? 'Sign In' : 'Create Account'}</span>
                </div>
              )}
            </button>

            {/* Toggle Login/Signup */}
            <div className="text-center">
              {isLoginMode ? (
                <button
                  type="button"
                  onClick={() => {
                    if (window.electronAPI?.openExternalLink) {
                      window.electronAPI.openExternalLink('https://ryvextweaks.com/login');
                    } else {
                      window.open('https://ryvextweaks.com/login', '_blank');
                    }
                  }}
                  className="text-ryvex-blue hover:text-ryvex-blue-hover transition-colors text-sm underline"
                >
                  Don't have an account? Create one
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setIsLoginMode(!isLoginMode);
                    setDisplayName('');
                  }}
                  className="text-ryvex-blue hover:text-ryvex-blue-hover transition-colors text-sm"
                >
                  Already have an account? Sign in
                </button>
              )}
            </div>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-gray-600"></div>
            <span className="px-4 text-gray-400 text-sm">or</span>
            <div className="flex-1 border-t border-gray-600"></div>
          </div>

          {/* Free Version Button */}
          <button
            onClick={handleUseFree}
            disabled={isLoading}
            className={`w-full bg-transparent border-2 border-gray-500 hover:border-white hover:bg-white hover:bg-opacity-10 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 ${
              isLoading ? 'cursor-not-allowed opacity-50' : 'hover:shadow-lg'
            }`}
          >
            Use Free Version
          </button>

        </div>
      </div>
      </div>
    </div>
  );
};

export default LoginScreen;