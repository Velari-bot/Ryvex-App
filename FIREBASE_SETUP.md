# Firebase Setup Guide for Ryvex Gaming Tweaks

This guide will help you set up Firebase authentication and Firestore database for the Ryvex Gaming Tweaks application.

## 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: `ryvex-gaming-tweaks` (or your preferred name)
4. Enable Google Analytics (optional)
5. Create the project

## 2. Enable Authentication

1. In the Firebase Console, go to "Authentication"
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" authentication
5. Enable "Anonymous" authentication (for free version users)

## 3. Set up Firestore Database

1. Go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location close to your users

## 4. Configure Security Rules

Replace the default Firestore rules with these:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own profile
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Licenses collection - read-only for authenticated users
    match /licenses/{licenseId} {
      allow read: if request.auth != null;
      allow write: if false; // Only admins can write licenses
    }
  }
}
```

## 5. Get Firebase Configuration

1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click "Web app" icon (`</>`)
4. Register app with name: `ryvex-gaming-tweaks-web`
5. Copy the configuration object

## 6. Set Environment Variables

Create a `.env.local` file in your project root:

```env
# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your-api-key-here
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=your-app-id

# Backend API URL (for production)
REACT_APP_API_URL=https://your-api-domain.com
```

## 7. Create Sample User Data

In Firestore, create a collection called `users` with these sample documents:

### PRO User Example:
```json
{
  "uid": "user123",
  "email": "pro@example.com",
  "userStatus": "PRO",
  "licenseKey": "RYVEX-PRO-2024-GAMING-BOOST-X7K9M",
  "subscriptionExpiresAt": "2025-12-31T23:59:59Z",
  "createdAt": "2024-01-01T00:00:00Z",
  "lastLoginAt": "2024-01-01T00:00:00Z"
}
```

### FREE User Example:
```json
{
  "uid": "user456",
  "email": "free@example.com",
  "userStatus": "FREE",
  "licenseKey": null,
  "subscriptionExpiresAt": null,
  "createdAt": "2024-01-01T00:00:00Z",
  "lastLoginAt": "2024-01-01T00:00:00Z"
}
```

### Optional: License Collection (for legacy support)
```json
{
  "licenseKey": "RYVEX-PRO-2024-GAMING-BOOST-X7K9M",
  "userStatus": "PRO",
  "isActive": true,
  "expiresAt": "2025-12-31T23:59:59Z",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

## 8. Test the Integration

1. Start your development server: `npm start`
2. Try logging in with a PRO license key: `RYVEX-PRO-2024-GAMING-BOOST-X7K9M`
3. Try the "Use Free Version" button
4. Check Firestore to see user profiles being created

## 9. Production Considerations

- Set up proper Firestore security rules
- Enable Firebase App Check for production
- Set up Firebase Functions for server-side license validation
- Configure proper CORS settings
- Set up monitoring and alerts

## 10. Admin Functions (Optional)

Create Firebase Functions for admin operations:

```javascript
// functions/src/admin.js
const functions = require('firebase-functions');
const admin = require('firebase-admin');

// Create new license
exports.createLicense = functions.https.onCall(async (data, context) => {
  // Verify admin permissions
  if (!context.auth || !context.auth.token.admin) {
    throw new functions.https.HttpsError('permission-denied', 'Admin access required');
  }
  
  const { licenseKey, userStatus, expiresAt } = data;
  
  await admin.firestore().collection('licenses').doc(licenseKey).set({
    licenseKey,
    userStatus,
    isActive: true,
    expiresAt: admin.firestore.Timestamp.fromDate(new Date(expiresAt)),
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  });
  
  return { success: true };
});
```

## Troubleshooting

- **Authentication errors**: Check Firebase project configuration
- **Firestore permission errors**: Verify security rules
- **Network errors**: Check CORS settings and API URLs
- **License validation fails**: Verify license data in Firestore

## Support

For issues with Firebase setup, check:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
