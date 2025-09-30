import { auth } from '../firebase/config';

/**
 * Fetch current user data from Firebase Auth
 * @returns {Promise<Object>} User data object
 */
export const getCurrentUserData = async () => {
  try {
    const user = auth.currentUser;
    
    if (!user) {
      throw new Error('No authenticated user found');
    }

    // Get fresh ID token
    const idToken = await user.getIdToken();
    
    // Return user data from Firebase Auth
    return {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || null,
      photoURL: user.photoURL || null,
      emailVerified: user.emailVerified,
      idToken: idToken
    };
  } catch (error) {
    console.error('Error fetching user data:', error);
    throw error;
  }
};

/**
 * Check if user profile is complete
 * @param {Object} userData - User data from Firebase
 * @returns {boolean} Whether profile is complete
 */
export const isProfileComplete = (userData) => {
  if (!userData) return false;
  
  // Profile is complete if user has a custom display name
  // (not just the email prefix)
  const emailPrefix = userData.email?.split('@')[0];
  return userData.displayName && userData.displayName !== emailPrefix;
};

/**
 * Sync user data with localStorage
 * @param {Object} userData - User data from Firebase
 */
export const syncUserDataWithLocalStorage = (userData) => {
  if (!userData) return;
  
  localStorage.setItem('userEmail', userData.email || '');
  localStorage.setItem('userDisplayName', userData.displayName || '');
  localStorage.setItem('userPhotoURL', userData.photoURL || '');
  localStorage.setItem('userId', userData.uid || '');
};
