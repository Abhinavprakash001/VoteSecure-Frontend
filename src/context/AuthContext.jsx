/**
 * AuthContext – provides authentication state to the entire app.
 *
 * Stored values:
 *   token  – raw JWT string (or null)
 *   user   – decoded payload { id, role } (or null)
 *   profile – full user profile from /user/profile (or null)
 *
 * Functions:
 *   loginUser(token)  – save token, decode, fetch profile
 *   logoutUser()      – clear everything
 *   refreshProfile()  – re-fetch profile from backend
 */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { decodeToken, saveAuth, clearAuth, isAuthenticated } from '../services/authService';
import { getProfile } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser]   = useState(() => {
    const t = localStorage.getItem('token');
    return t ? decodeToken(t) : null;
  });
  const [profile, setProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(false);

  const refreshProfile = useCallback(async () => {
    if (!localStorage.getItem('token')) return;
    setLoadingProfile(true);
    try {
      const data = await getProfile();
      setProfile(data);
    } catch {
      // token may be expired; interceptor will handle redirect
    } finally {
      setLoadingProfile(false);
    }
  }, []);

  // On mount, fetch profile if already logged in
  useEffect(() => {
    if (isAuthenticated()) {
      refreshProfile();
    }
  }, [refreshProfile]);

  const loginUser = useCallback(async (newToken) => {
    saveAuth(newToken);
    setToken(newToken);
    const decoded = decodeToken(newToken);
    setUser(decoded);
    // fetch profile after login
    try {
      const data = await getProfile();
      setProfile(data);
    } catch {/* ignore */}
  }, []);

  const logoutUser = useCallback(() => {
    clearAuth();
    setToken(null);
    setUser(null);
    setProfile(null);
  }, []);

  const value = {
    token,
    user,          // { id, role, iat, exp }
    profile,       // { name, age, mobile, email, address, role, isVoted, _id }
    loadingProfile,
    loginUser,
    logoutUser,
    refreshProfile,
    isAdmin: user?.role === 'admin',
    isVoter: user?.role === 'voter',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/** Hook to consume auth context */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
};
