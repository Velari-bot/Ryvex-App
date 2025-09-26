import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signOut, onAuthStateChanged, User, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, collection, query, where, getDocs } from 'firebase/firestore';

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "demo-api-key",
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "demo-project.firebaseapp.com",
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "demo-project-id",
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "demo-project.appspot.com",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "demo-app-id"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

// User status interface
export interface UserProfile {
  uid: string;
  email?: string;
  licenseKey?: string;
  userStatus: 'FREE' | 'PRO';
  subscriptionExpiresAt?: Date;
  createdAt: Date;
  lastLoginAt: Date;
}

// License verification function
export const verifyLicenseKey = async (licenseKey: string): Promise<{ success: boolean; userStatus: 'FREE' | 'PRO'; message: string }> => {
  try {
    // Check if license key exists in Firestore
    const licensesRef = collection(db, 'licenses');
    const q = query(licensesRef, where('licenseKey', '==', licenseKey));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return {
        success: false,
        userStatus: 'FREE',
        message: 'Invalid license key. Please check your key and try again.'
      };
    }
    
    const licenseDoc = querySnapshot.docs[0];
    const licenseData = licenseDoc.data();
    
    // Check if license is expired
    if (licenseData.expiresAt && new Date(licenseData.expiresAt.toDate()) < new Date()) {
      return {
        success: false,
        userStatus: 'FREE',
        message: 'License key has expired. Please renew your subscription.'
      };
    }
    
    // Check if license is active
    if (!licenseData.isActive) {
      return {
        success: false,
        userStatus: 'FREE',
        message: 'License key is not active. Please contact support.'
      };
    }
    
    return {
      success: true,
      userStatus: licenseData.userStatus || 'PRO',
      message: `License verified successfully! Welcome to Ryvex ${licenseData.userStatus || 'PRO'}.`
    };
    
  } catch (error) {
    console.error('License verification error:', error);
    return {
      success: false,
      userStatus: 'FREE',
      message: 'Network error. Please check your connection and try again.'
    };
  }
};

// Get user profile from Firestore
export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  try {
    console.log('👤 Getting user profile for UID:', uid);
    const userDoc = await getDoc(doc(db, 'users', uid));
    
    if (userDoc.exists()) {
      const data = userDoc.data();
      console.log('📄 User profile data from Firebase:', data);
      
      // Check for active subscriptions in the user profile document
      let hasActiveSubscription = false;
      
      // Check tweakAppSubscription (pro subscription)
      if (data.tweakAppSubscription) {
        console.log('📋 Found tweakAppSubscription in user profile:', data.tweakAppSubscription);
        
        if (data.tweakAppSubscription.isActive === true) {
          // Check if not expired
          if (data.tweakAppSubscription.endDate) {
            const endDate = new Date(data.tweakAppSubscription.endDate.toDate());
            const now = new Date();
            console.log('📅 Pro subscription end date:', endDate, 'Current date:', now, 'Is valid:', endDate > now);
            
            if (endDate > now) {
              hasActiveSubscription = true;
              console.log('✅ Active PRO subscription found in user profile!');
            } else {
              console.log('⚠️ PRO subscription expired');
            }
          } else {
            hasActiveSubscription = true;
            console.log('✅ Active PRO subscription found (no end date)!');
          }
        } else {
          console.log('⚠️ PRO subscription is not active:', data.tweakAppSubscription.isActive);
        }
      }
      
      // Check subscriptions array (elite_utility)
      if (data.subscriptions && Array.isArray(data.subscriptions)) {
        console.log('📋 Found subscriptions array in user profile:', data.subscriptions);
        
        for (const subscription of data.subscriptions) {
          if (subscription.isActive === true) {
            // Check if not expired
            if (subscription.endDate) {
              const endDate = new Date(subscription.endDate.toDate());
              const now = new Date();
              console.log('📅 Subscription end date:', endDate, 'Current date:', now, 'Is valid:', endDate > now);
              
              if (endDate > now) {
                hasActiveSubscription = true;
                console.log('✅ Active subscription found in user profile:', subscription.type);
                break;
              } else {
                console.log('⚠️ Subscription expired:', subscription.type);
              }
            } else {
              hasActiveSubscription = true;
              console.log('✅ Active subscription found (no end date):', subscription.type);
              break;
            }
          } else {
            console.log('⚠️ Subscription is not active:', subscription.type, subscription.isActive);
          }
        }
      }
      
      // Determine final user status
      const userStatus = hasActiveSubscription ? 'PRO' : (data.userStatus || 'FREE');
      console.log('🎯 Final user status determined:', userStatus, '(hasActiveSubscription:', hasActiveSubscription, ', original status:', data.userStatus, ')');
      
      return {
        uid,
        email: data.email,
        licenseKey: data.licenseKey,
        userStatus,
        subscriptionExpiresAt: data.subscriptionExpiresAt?.toDate(),
        createdAt: data.createdAt?.toDate(),
        lastLoginAt: data.lastLoginAt?.toDate()
      };
    }
    
    console.log('❌ No user profile found in Firebase');
    return null;
  } catch (error) {
    console.error('❌ Error getting user profile:', error);
    return null;
  }
};

// Create or update user profile
export const createUserProfile = async (user: User, licenseKey?: string, userStatus: 'FREE' | 'PRO' = 'FREE'): Promise<void> => {
  try {
    const userProfile: Partial<UserProfile> = {
      email: user.email || undefined,
      licenseKey,
      userStatus,
      createdAt: new Date(),
      lastLoginAt: new Date()
    };
    
    await setDoc(doc(db, 'users', user.uid), userProfile, { merge: true });
  } catch (error) {
    console.error('Error creating user profile:', error);
  }
};

// Update user login time
export const updateLastLogin = async (uid: string): Promise<void> => {
  try {
    await setDoc(doc(db, 'users', uid), { lastLoginAt: new Date() }, { merge: true });
  } catch (error) {
    console.error('Error updating last login:', error);
  }
};

// Sign in with email and password
export const signInWithEmail = async (email: string, password: string): Promise<User> => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    console.error('Email sign-in error:', error);
    throw error;
  }
};

// Create account with email and password
export const createAccountWithEmail = async (email: string, password: string, displayName?: string): Promise<User> => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Update display name if provided
    if (displayName) {
      await updateProfile(user, { displayName });
    }
    
    return user;
  } catch (error) {
    console.error('Account creation error:', error);
    throw error;
  }
};

// Sign in anonymously for demo purposes
export const signInAnonymouslyForDemo = async (): Promise<User> => {
  try {
    const userCredential = await signInAnonymously(auth);
    return userCredential.user;
  } catch (error) {
    console.error('Anonymous sign-in error:', error);
    throw error;
  }
};

// Sign out user
export const signOutUser = async (): Promise<void> => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Sign out error:', error);
    throw error;
  }
};

// Listen to auth state changes
export const onAuthStateChange = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

export default app;
