import React, { useEffect } from 'react';
import { useAuthStore } from './store/authStore';
import LoginScreen from './components/LoginScreen';
import MainApp from './components/MainApp';

const App: React.FC = () => {
  const { isLoggedIn, isLoading, initializeAuth } = useAuthStore();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  // Show loading state while auth is initializing
  if (isLoading) {
    return (
      <div className="font-mono bg-black min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ryvex-blue mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading Ryvex Tweaks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="font-mono">
      {isLoggedIn ? <MainApp /> : <LoginScreen />}
    </div>
  );
};

export default App;
