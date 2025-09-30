import { useState, useEffect } from 'react';
import { updateProfile } from 'firebase/auth';
import { auth } from '../firebase/config';
import { motion, AnimatePresence } from 'framer-motion';
import { getCurrentUserData } from '../utils/firebaseUtils';

const ProfileCompletion = ({ onProfileComplete, onCancel }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    profilePhotoUrl: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [initialLoading, setInitialLoading] = useState(true);

  // Fetch existing user data on component mount
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = await getCurrentUserData();
        
        // Pre-fill form with existing user data
        setFormData({
          fullName: userData.displayName || '',
          profilePhotoUrl: userData.photoURL || ''
        });
        
        setInitialLoading(false);
      } catch (error) {
        console.error('Error fetching user data:', error);
        setInitialLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const validateForm = () => {
    const newErrors = {};

    // Full Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    }

    // Profile Photo URL validation (optional but if provided, should be valid)
    if (formData.profilePhotoUrl && !isValidUrl(formData.profilePhotoUrl)) {
      newErrors.profilePhotoUrl = 'Please enter a valid URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setErrors({});
    setSuccessMessage('');

    try {
      const user = auth.currentUser;
      
      if (!user) {
        throw new Error('No user found. Please log in again.');
      }

      // Prepare profile update data
      const updateData = {
        displayName: formData.fullName.trim()
      };

      // Add photo URL only if provided
      if (formData.profilePhotoUrl.trim()) {
        updateData.photoURL = formData.profilePhotoUrl.trim();
      }

      // Update Firebase user profile
      await updateProfile(user, updateData);

      // Update localStorage with new data
      localStorage.setItem('userDisplayName', formData.fullName.trim());
      if (formData.profilePhotoUrl.trim()) {
        localStorage.setItem('userPhotoURL', formData.profilePhotoUrl.trim());
      }

      setSuccessMessage('Profile updated successfully!');

      // Call the completion callback after a short delay
      setTimeout(() => {
        onProfileComplete({
          displayName: formData.fullName.trim(),
          photoURL: formData.profilePhotoUrl.trim() || null
        });
      }, 1500);

    } catch (error) {
      console.error('Profile update error:', error);
      
      // Handle different error types
      switch (error.code) {
        case 'auth/requires-recent-login':
          setErrors({ general: 'Please log out and log in again to update your profile.' });
          break;
        case 'auth/network-request-failed':
          setErrors({ general: 'Network error. Please check your connection and try again.' });
          break;
        default:
          setErrors({ general: 'Failed to update profile. Please try again.' });
      }
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = formData.fullName.trim() && Object.values(errors).every(error => !error);

  // Show loading state while fetching user data
  if (initialLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500 flex items-center justify-center p-4 relative overflow-hidden">
        <motion.div 
          className="max-w-lg w-full bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 relative z-10 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.div 
            className="flex flex-col items-center justify-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full mb-4"
            />
            <p className="text-gray-600 text-lg">Loading your profile data...</p>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-300 rounded-full opacity-20"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-300 rounded-full opacity-20"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <motion.div 
        className="max-w-lg w-full bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 relative z-10"
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <motion.h1 
            className="text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            Contact Details
          </motion.h1>
          <motion.p 
            className="text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            Complete your profile information ✨
          </motion.p>
        </motion.div>

        <motion.form 
          onSubmit={handleSubmit} 
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {/* General Error */}
          <AnimatePresence>
            {errors.general && (
              <motion.div 
                className="bg-red-50 border border-red-200 rounded-xl p-4"
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-red-600 text-sm flex items-center">
                  <motion.span 
                    className="mr-2"
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    ⚠️
                  </motion.span>
                  {errors.general}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Success Message */}
          <AnimatePresence>
            {successMessage && (
              <motion.div 
                className="bg-green-50 border border-green-200 rounded-xl p-4"
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-green-600 text-sm flex items-center">
                  <motion.span 
                    className="mr-2"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                  >
                    🎉
                  </motion.span>
                  {successMessage}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Full Name Field */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
              <span className="flex items-center">
                <span className="mr-2">👤</span>
                Full Name:
              </span>
            </label>
            <motion.input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-4 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all duration-300 text-lg ${
                errors.fullName ? 'border-red-400 bg-red-50' : 'border-gray-300 hover:border-indigo-300'
              }`}
              placeholder="Enter your full name"
              whileFocus={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
            <AnimatePresence>
              {errors.fullName && (
                <motion.p 
                  className="mt-2 text-sm text-red-600 flex items-center"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <span className="mr-1">❌</span>
                  {errors.fullName}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Profile Photo URL Field */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <label htmlFor="profilePhotoUrl" className="block text-sm font-semibold text-gray-700 mb-2">
              <span className="flex items-center">
                <span className="mr-2">🌐</span>
                Profile Photo URL
              </span>
            </label>
            <motion.input
              type="url"
              id="profilePhotoUrl"
              name="profilePhotoUrl"
              value={formData.profilePhotoUrl}
              onChange={handleInputChange}
              className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-4 focus:ring-purple-500/30 focus:border-purple-500 transition-all duration-300 text-lg ${
                errors.profilePhotoUrl ? 'border-red-400 bg-red-50' : 'border-gray-300 hover:border-purple-300'
              }`}
              placeholder="Enter your profile photo URL (optional)"
              whileFocus={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
            <AnimatePresence>
              {errors.profilePhotoUrl && (
                <motion.p 
                  className="mt-2 text-sm text-red-600 flex items-center"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <span className="mr-1">❌</span>
                  {errors.profilePhotoUrl}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Action Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <motion.button
              type="submit"
              disabled={!isFormValid || loading}
              className={`flex-1 py-4 px-6 rounded-xl font-bold text-white text-lg transition-all duration-300 ${
                isFormValid && !loading
                  ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 focus:ring-4 focus:ring-indigo-500/30 shadow-lg hover:shadow-xl'
                  : 'bg-gray-400 cursor-not-allowed'
              }`}
              whileHover={isFormValid && !loading ? { scale: 1.02, y: -2 } : {}}
              whileTap={isFormValid && !loading ? { scale: 0.98 } : {}}
            >
              {loading ? (
                <motion.div 
                  className="flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <motion.svg 
                    className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </motion.svg>
                  Updating...
                </motion.div>
              ) : (
                <motion.span
                  animate={isFormValid ? { 
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] 
                  } : {}}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  🔄 Update
                </motion.span>
              )}
            </motion.button>

            <motion.button
              type="button"
              onClick={onCancel}
              className="px-6 py-4 bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 text-white font-bold rounded-xl transition-all duration-300"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Cancel
            </motion.button>
          </motion.div>
        </motion.form>
      </motion.div>
    </div>
  );
};

export default ProfileCompletion;
