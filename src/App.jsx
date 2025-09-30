
import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Signup from './components/Signup';
import Login from './components/Login';
import Welcome from './components/Welcome';

const AppContent = () => {
  const { authState, setAuthState } = useAuth();

  const handleLoginSuccess = (userData) => {
    setAuthState('welcome');
  };

  const handleLogout = () => {
    setAuthState('login');
  };

  const switchToLogin = () => {
    setAuthState('login');
  };

  const switchToSignup = () => {
    setAuthState('signup');
  };

  switch (authState) {
    case 'welcome':
      return <Welcome onLogout={handleLogout} />;
    case 'login':
      return <Login onLoginSuccess={handleLoginSuccess} switchToSignup={switchToSignup} />;
    case 'signup':
    default:
      return <Signup switchToLogin={switchToLogin} />;
  }
};

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <AppContent />
      </div>
    </AuthProvider>
  );
}

export default App
