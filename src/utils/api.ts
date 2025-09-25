// API endpoints for license verification and user management
import { verifyLicenseKey as firebaseVerifyLicenseKey, getUserProfile, UserProfile } from '../config/firebase';

export interface LicenseVerificationResponse {
  success: boolean;
  userStatus: 'FREE' | 'PRO';
  message: string;
  features?: string[];
}

export const verifyLicenseKey = async (licenseKey: string): Promise<LicenseVerificationResponse> => {
  try {
    // Use Firebase to verify license key
    const result = await firebaseVerifyLicenseKey(licenseKey);
    
    if (result.success) {
      const features = result.userStatus === 'PRO' ? [
        'All System Tweaks',
        'Advanced Network Optimization', 
        'FPS Boost Presets',
        'Registry Tweaks',
        'Priority Support',
        'Auto-Updates'
      ] : [
        'Basic System Tweaks',
        'Limited Network Optimization',
        'Community Support'
      ];
      
      return {
        ...result,
        features
      };
    }
    
    return result;
  } catch (error) {
    console.error('License verification error:', error);
    return {
      success: false,
      userStatus: 'FREE',
      message: 'Network error. Please check your connection and try again.'
    };
  }
};

// Check user status from Firebase
export const checkUserStatus = async (uid: string): Promise<{ status: 'FREE' | 'PRO'; expiresAt?: string; profile?: UserProfile }> => {
  try {
    const profile = await getUserProfile(uid);
    
    if (profile) {
      return {
        status: profile.userStatus,
        expiresAt: profile.subscriptionExpiresAt?.toISOString(),
        profile
      };
    }
    
    return {
      status: 'FREE' // Default to free if no profile found
    };
  } catch (error) {
    console.error('Error checking user status:', error);
    return {
      status: 'FREE'
    };
  }
};

// Check feature availability based on user status
export const checkFeatureAccess = (feature: string, userStatus: 'FREE' | 'PRO'): boolean => {
  const freeFeatures = [
    'disable-game-dvr',
    'disable-fullscreen-optimization', 
    'high-performance-power-plan',
    'tcp-optimizer',
    'dns-optimization',
    'disable-vsync-globally',
    'gpu-scheduling'
  ];
  
  if (userStatus === 'PRO') {
    return true; // PRO users get everything
  }
  
  return freeFeatures.includes(feature);
};

// Backend API URL for production
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

// Helper function to make API calls
export const apiCall = async (endpoint: string, options: RequestInit = {}): Promise<Response> => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };
  
  return fetch(url, defaultOptions);
};
