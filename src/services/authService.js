/**
 * Auth service – wraps user signup, login, profile and password endpoints.
 *
 * Security note: JWTs are stored in localStorage for simplicity.
 * This means they are accessible to JavaScript running on the page.
 * For higher-security deployments consider HttpOnly cookies instead.
 */
import api from './api';

/** Register a new voter account */
export const signup = async (userData) => {
  const response = await api.post('/user/signup', userData);
  return response.data; // { message, token }
};

/**
 * Login with Aadhaar number and password.
 * The backend returns { token } – we decode the role from the JWT payload.
 */
export const login = async (aadharCardNumber, password) => {
  const response = await api.post('/user/login', { aadharCardNumber, password });
  return response.data; // { token }
};

/** Fetch the authenticated user's profile (password & aadhaar excluded by backend) */
export const getProfile = async () => {
  const response = await api.get('/user/profile');
  return response.data;
};

/** Update the authenticated user's password */
export const changePassword = async (currentPassword, newPassword) => {
  const response = await api.put('/user/profile/password', {
    currentPassword,
    newPassword,
  });
  return response.data;
};

/**
 * Decode the JWT payload (the part between the two dots).
 * No signature verification – verification happens on the backend.
 */
export const decodeToken = (token) => {
  try {
    const base64Payload = token.split('.')[1];
    const decoded = JSON.parse(atob(base64Payload));
    return decoded; // { id, role, iat, exp }
  } catch {
    return null;
  }
};

/** Persist token and role in localStorage after a successful login/signup */
export const saveAuth = (token) => {
  localStorage.setItem('token', token);
  const decoded = decodeToken(token);
  if (decoded?.role) {
    localStorage.setItem('role', decoded.role);
  }
};

/** Clear auth data on logout */
export const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
};

/** Returns true if a token exists in storage */
export const isAuthenticated = () => !!localStorage.getItem('token');

/** Returns the stored role string ('voter' | 'admin' | 'candidate') */
export const getRole = () => localStorage.getItem('role');
