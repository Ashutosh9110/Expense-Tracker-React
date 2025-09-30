import { useState, useEffect } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import { motion, AnimatePresence } from 'framer-motion';
import ProfileCompletion from './ProfileCompletion';

const Welcome = ({ onLogout }) => {
  const [userInfo, setUserInfo] = useState({
    email: '',
    displayName: ''
  });
  const [showProfileCompletion, setShowProfileCompletion] = useState(false);
  const [isProfileComplete, setIsProfileComplete] = useState(false);

  useEffect(() => {
    // Get user info from localStorage
    const email = localStorage.getItem('userEmail');
    const displayName = localStorage.getItem('userDisplayName');
    
    setUserInfo({
      email: email || 'User',
      displayName: displayName || email?.split('@')[0] || 'User'
    });

    // Check if profile is complete
    // Profile is considered incomplete if displayName is just the email prefix
    const isComplete = displayName && displayName !== email?.split('@')[0];
    setIsProfileComplete(isComplete);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // Clear localStorage
      localStorage.removeItem('expenseTrackerToken');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userDisplayName');
      localStorage.removeItem('userPhotoURL');
      onLogout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleCompleteProfile = () => {
    setShowProfileCompletion(true);
  };

  const handleProfileComplete = (profileData) => {
    setUserInfo(prev => ({
      ...prev,
      displayName: profileData.displayName
    }));
    setIsProfileComplete(true);
    setShowProfileCompletion(false);
  };

  const handleCancelProfile = () => {
    setShowProfileCompletion(false);
  };

  // Show profile completion form if user clicked to complete profile
  if (showProfileCompletion) {
    return (
      <ProfileCompletion 
        onProfileComplete={handleProfileComplete}
        onCancel={handleCancelProfile}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 flex items-center justify-center p-4 relative overflow-hidden">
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
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-300 rounded-full opacity-20"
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
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-white rounded-full opacity-10"
          animate={{
            rotate: 360,
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Incomplete Profile Notification */}
      <AnimatePresence>
        {!isProfileComplete && (
          <motion.div 
            className="absolute top-4 right-4 z-20"
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="bg-gradient-to-r from-pink-100 to-red-100 border border-pink-200 rounded-xl p-4 shadow-lg max-w-sm">
              <p className="text-purple-800 text-sm font-medium">
                Your profile is incomplete.{' '}
                <motion.button
                  onClick={handleCompleteProfile}
                  className="text-purple-900 font-bold underline hover:text-purple-700 transition-colors duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Complete now
                </motion.button>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="max-w-2xl w-full bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-12 relative z-10 text-center"
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <motion.h1 
            className="text-6xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-6"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            Welcome to Expense Tracker
          </motion.h1>
        </motion.div>

        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <motion.p 
            className="text-2xl text-gray-700 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            Hello, <span className="font-bold text-green-600">{userInfo.displayName}</span>! 👋
          </motion.p>
          <motion.p 
            className="text-lg text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            {userInfo.email}
          </motion.p>
        </motion.div>

        {/* Feature highlights */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
        >
          {[
            { icon: '💰', title: 'Track Expenses', desc: 'Monitor your spending' },
            { icon: '📊', title: 'Analytics', desc: 'View detailed reports' },
            { icon: '🎯', title: 'Goals', desc: 'Set financial targets' }
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl border border-gray-200"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.3 + index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <motion.div 
                className="text-4xl mb-3"
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.5,
                  ease: "easeInOut"
                }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Action buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            🚀 Start Tracking
          </motion.button>
          
          <motion.button
            onClick={handleLogout}
            className="px-8 py-4 bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            🚪 Logout
          </motion.button>
        </motion.div>

        {/* Fun animated elements */}
        <motion.div 
          className="flex justify-center space-x-4 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 0.5 }}
        >
          {['🎉', '✨', '🌟', '💫'].map((emoji, index) => (
            <motion.span
              key={index}
              className="text-3xl"
              animate={{
                y: [0, -15, 0],
                rotate: [0, 10, -10, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.3,
                ease: "easeInOut"
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Welcome;
