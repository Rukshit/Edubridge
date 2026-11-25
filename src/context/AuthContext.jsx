import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
  authService,
  sessionService,
  getClientDeviceLabel,
} from '../lib/supabaseClient';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sessionConflictNotice, setSessionConflictNotice] = useState(null);
  const userRef = useRef(null);

  // Keep ref in sync so event handler always reads latest user without closure staleness
  useEffect(() => {
    userRef.current = user;
  }, [user]);

  // Run ONCE on mount — register event listeners and load initial user
  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
    setIsLoading(false);

    // Listen for custom session revocation events (e.g. another device takes over)
    const handleSessionChange = () => {
      const freshUser = authService.getCurrentUser();
      if (!freshUser && userRef.current) {
        setSessionConflictNotice(
          'Your active session was terminated because this account signed in from another device (Single-Device Session Policy FR-10).'
        );
        setUser(null);
      } else {
        setUser(freshUser);
      }
    };

    window.addEventListener('edubridge_session_acquired', handleSessionChange);
    window.addEventListener('edubridge_auth_change', handleSessionChange);

    return () => {
      window.removeEventListener('edubridge_session_acquired', handleSessionChange);
      window.removeEventListener('edubridge_auth_change', handleSessionChange);
    };
  }, []); // Empty deps — run once on mount only

  const loginWithPassword = async (email, password, forceTakeover = false) => {
    const res = await authService.loginWithPassword(email, password, forceTakeover);
    if (!res.sessionConflict) {
      setUser(res.user);
      setSessionConflictNotice(null);
    }
    return res;
  };

  const loginWithOtp = async (email, otpCode, forceTakeover = false) => {
    const res = await authService.loginWithOtp(email, otpCode, forceTakeover);
    if (!res.sessionConflict) {
      setUser(res.user);
      setSessionConflictNotice(null);
    }
    return res;
  };

  const register = async (formData) => {
    return await authService.register(formData);
  };

  const verifyOtp = async (email, otpCode) => {
    return await authService.verifyRegistrationOtp(email, otpCode);
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setSessionConflictNotice(null);
  };

  const refreshUser = () => {
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
  };

  const value = {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    loginWithPassword,
    loginWithOtp,
    register,
    verifyOtp,
    logout,
    refreshUser,
    deviceLabel: getClientDeviceLabel(),
    sessionConflictNotice,
    clearConflictNotice: () => setSessionConflictNotice(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
