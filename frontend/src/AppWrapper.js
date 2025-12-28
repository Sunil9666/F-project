import axios from "axios";
import React, { useState, useEffect } from 'react';
import './App.css';
import LoginPage from './components/LoginPage';
import RegistrationPage from './components/RegistrationPage';
import AppDashboard from './AppDashboard';
import ErrorBoundary from './components/ErrorBoundary';

// Add global error boundary
window.addEventListener('error', (event) => {
  console.error('Global error caught:', event.error);
  console.error('Error message:', event.message);
  console.error('Error stack:', event.error?.stack);
});

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('login');

  console.log('App rendered - isAuthenticated:', isAuthenticated, 'currentPage:', currentPage);

  useEffect(function() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (token && user) {
      setIsAuthenticated(true);
      setCurrentUser(JSON.parse(user));
    }
    setLoading(false);
  }, []);

  const handleLogin = function(user) {
    console.log('handleLogin called with user:', user);
    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  const handleLogout = function() {
    console.log('handleLogout called');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  const handleRegistrationSuccess = function(user) {
    console.log('handleRegistrationSuccess called with user:', user);
    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  const switchToLogin = function() {
    console.log('switchToLogin called');
    setCurrentPage('login');
  };

  const switchToRegister = function() {
    console.log('switchToRegister called');
    setCurrentPage('register');
  };

  if (loading) {
    return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>Loading...</div>;
  }

  return (
    <ErrorBoundary>
      {isAuthenticated ? (
        <AppDashboard user={currentUser} onLogout={handleLogout} />
      ) : (
        <>
          {currentPage === 'login' ? (
            <LoginPage onLogin={handleLogin} onSwitchToRegister={switchToRegister} />
          ) : (
            <RegistrationPage onSuccess={handleRegistrationSuccess} onBackToLogin={switchToLogin} />
          )}
        </>
      )}
    </ErrorBoundary>
  );
}

export default App;
