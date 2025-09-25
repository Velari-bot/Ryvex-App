import { create } from 'zustand';
import { 
  verifyLicenseKey, 
  createUserProfile, 
  getUserProfile, 
  updateLastLogin,
  onAuthStateChange,
  signInAnonymouslyForDemo,
  signInWithEmail,
  createAccountWithEmail,
  signOutUser
} from '../config/firebase';
import { User } from 'firebase/auth';
import { checkUserStatus } from '../utils/api';

export type UserStatus = 'FREE' | 'PRO';

interface AuthState {
  isLoggedIn: boolean;
  userStatus: UserStatus;
  licenseKey: string | null;
  isLoading: boolean;
  firebaseUser: User | null;
  userProfile: any | null;
  loginWithEmail: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  createAccount: (email: string, password: string, displayName?: string) => Promise<{ success: boolean; message: string }>;
  logout: () => Promise<void>;
  setUserStatus: (status: UserStatus) => void;
  useFreeVersion: () => Promise<void>;
  initializeAuth: () => Promise<void>;
  verifyLicenseKey: (licenseKey: string) => Promise<{ success: boolean; message: string; userStatus: UserStatus }>;
  loadLocalAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  isLoggedIn: false,
  userStatus: 'FREE',
  licenseKey: null,
  isLoading: true,
  firebaseUser: null,
  userProfile: null,
  
  loginWithEmail: async (email: string, password: string) => {
    try {
      // Sign in with Firebase
      const firebaseUser = await signInWithEmail(email, password);
      
      // Get user profile from Firestore to determine PRO/FREE status
      const userStatusResult = await checkUserStatus(firebaseUser.uid);
      const profile = userStatusResult.profile;
      
      // Set auth state
      set({
        isLoggedIn: true,
        firebaseUser,
        userStatus: profile?.userStatus || 'FREE',
        licenseKey: profile?.licenseKey || null,
        userProfile: profile
      });
      
      // Update last login time
      await updateLastLogin(firebaseUser.uid);
      
      // Persist to electron store or localStorage
      const authData = {
        isLoggedIn: true,
        userStatus: profile?.userStatus || 'FREE',
        licenseKey: profile?.licenseKey || null
      };
      
      if (window.electronAPI) {
        window.electronAPI.store.set('auth', authData);
      } else {
        localStorage.setItem('ryvex-auth', JSON.stringify(authData));
      }
      
      const status = profile?.userStatus || 'FREE';
      return { 
        success: true, 
        message: `Welcome back! You're logged in as ${status} user.` 
      };
    } catch (error: any) {
      console.error('Login error:', error);
      
      // Handle specific Firebase auth errors
      let message = 'Login failed. Please try again.';
      if (error.code === 'auth/user-not-found') {
        message = 'No account found with this email address.';
      } else if (error.code === 'auth/wrong-password') {
        message = 'Incorrect password. Please try again.';
      } else if (error.code === 'auth/invalid-email') {
        message = 'Invalid email address format.';
      } else if (error.code === 'auth/too-many-requests') {
        message = 'Too many failed attempts. Please try again later.';
      }
      
      return { success: false, message };
    }
  },

  createAccount: async (email: string, password: string, displayName?: string) => {
    try {
      // Create account with Firebase
      const firebaseUser = await createAccountWithEmail(email, password, displayName);
      
      // Create user profile in Firestore (default to FREE)
      await createUserProfile(firebaseUser, undefined, 'FREE');
      
      // Set auth state
      set({
        isLoggedIn: true,
        firebaseUser,
        userStatus: 'FREE',
        licenseKey: null,
        userProfile: {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          userStatus: 'FREE',
          createdAt: new Date(),
          lastLoginAt: new Date()
        }
      });
      
      // Persist to electron store or localStorage
      const authData = {
        isLoggedIn: true,
        userStatus: 'FREE',
        licenseKey: null
      };
      
      if (window.electronAPI) {
        window.electronAPI.store.set('auth', authData);
      } else {
        localStorage.setItem('ryvex-auth', JSON.stringify(authData));
      }
      
      return { 
        success: true, 
        message: 'Account created successfully! Welcome to Ryvex FREE.' 
      };
    } catch (error: any) {
      console.error('Account creation error:', error);
      
      // Handle specific Firebase auth errors
      let message = 'Account creation failed. Please try again.';
      if (error.code === 'auth/email-already-in-use') {
        message = 'An account with this email already exists.';
      } else if (error.code === 'auth/invalid-email') {
        message = 'Invalid email address format.';
      } else if (error.code === 'auth/weak-password') {
        message = 'Password should be at least 6 characters long.';
      }
      
      return { success: false, message };
    }
  },
  
  logout: async () => {
    try {
      // Sign out from Firebase
      await signOutUser();
      
      set({ 
        isLoggedIn: false, 
        licenseKey: null, 
        userStatus: 'FREE',
        firebaseUser: null,
        userProfile: null
      });
      
      // Clear from electron store or localStorage
      if (window.electronAPI) {
        window.electronAPI.store.delete('auth');
      } else {
        localStorage.removeItem('ryvex-auth');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  },
  
  setUserStatus: (status: UserStatus) => {
    set({ userStatus: status });
    
    // Update electron store or localStorage
    if (window.electronAPI) {
      window.electronAPI.store.get('auth').then((auth: any) => {
        if (auth) {
          window.electronAPI.store.set('auth', { ...auth, userStatus: status });
        }
      });
    } else {
      const authStr = localStorage.getItem('ryvex-auth');
      if (authStr) {
        try {
          const auth = JSON.parse(authStr);
          auth.userStatus = status;
          localStorage.setItem('ryvex-auth', JSON.stringify(auth));
        } catch (error) {
          console.error('Failed to update user status in localStorage:', error);
        }
      }
    }
  },
  
  useFreeVersion: async () => {
    try {
      console.log('Starting free version sign-in...');
      
      // Sign in anonymously for free version
      const firebaseUser = await signInAnonymouslyForDemo();
      console.log('Anonymous sign-in successful:', firebaseUser.uid);
      
      set({ 
        isLoggedIn: true, 
        licenseKey: null, 
        userStatus: 'FREE',
        firebaseUser
      });
      
      // Create user profile in Firebase
      await createUserProfile(firebaseUser, undefined, 'FREE');
      console.log('User profile created successfully');
      
      // Persist free version state
      const authData = {
        isLoggedIn: true,
        licenseKey: null,
        userStatus: 'FREE'
      };
      
      if (window.electronAPI) {
        await window.electronAPI.store.set('auth', authData);
      } else {
        localStorage.setItem('ryvex-auth', JSON.stringify(authData));
      }
      
      console.log('Free version setup complete');
    } catch (error) {
      console.error('Free version sign-in error:', error);
      throw error; // Re-throw to show error in UI
    }
  },
  
  initializeAuth: async () => {
    set({ isLoading: true });
    
    try {
      // Listen to Firebase auth state changes
      onAuthStateChange(async (firebaseUser) => {
        if (firebaseUser) {
          // User is signed in to Firebase
          set({ firebaseUser });
          
          // Get user profile from Firebase
          const userStatusResult = await checkUserStatus(firebaseUser.uid);
          const profile = userStatusResult.profile;
          
          if (profile) {
            set({
              isLoggedIn: true,
              userStatus: profile.userStatus,
              licenseKey: profile.licenseKey || null,
              userProfile: profile
            });
            
            // Update last login time
            await updateLastLogin(firebaseUser.uid);
          } else {
            // No profile found, check local storage
            await get().loadLocalAuth();
          }
        } else {
          // User is signed out, check local storage
          await get().loadLocalAuth();
        }
        
        set({ isLoading: false });
      });
      
      // Load from local storage while Firebase initializes
      await get().loadLocalAuth();
      
    } catch (error) {
      console.error('Failed to initialize auth:', error);
      set({ isLoading: false });
    }
  },
  
  verifyLicenseKey: async (licenseKey: string) => {
    return await verifyLicenseKey(licenseKey);
  },
  
  // Helper method to load from local storage
  loadLocalAuth: async () => {
    try {
      if (window.electronAPI) {
        // Running in Electron
        const auth = await window.electronAPI.store.get('auth');
        if (auth) {
          set({
            isLoggedIn: auth.isLoggedIn,
            licenseKey: auth.licenseKey,
            userStatus: auth.userStatus || 'FREE'
          });
        }
      } else {
        // Running in web browser - use localStorage as fallback
        const authStr = localStorage.getItem('ryvex-auth');
        if (authStr) {
          try {
            const auth = JSON.parse(authStr);
            set({
              isLoggedIn: auth.isLoggedIn,
              licenseKey: auth.licenseKey,
              userStatus: auth.userStatus || 'FREE'
            });
          } catch (parseError) {
            console.error('Failed to parse auth from localStorage:', parseError);
            localStorage.removeItem('ryvex-auth');
          }
        }
      }
    } catch (error) {
      console.error('Failed to load local auth:', error);
    }
  }
}));
