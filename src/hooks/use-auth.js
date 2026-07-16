import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  createElement,
} from "react";

import {
  loginRequest,
  registerRequest,
  logoutRequest,
  fetchCurrentUser,
} from "../services/auth.service";
import { getStorageItem, setStorageItem } from "../utils/helpers";

const TOKEN_KEY = "edubot_token";
const USER_KEY = "edubot_user";

const AuthContext = createContext(null);

/**
 * Wrap the app with <AuthProvider> once, in main.jsx:
 *
 *   <AuthProvider>
 *     <App />
 *   </AuthProvider>
 *
 * Written with createElement (not JSX) since this file is .js —
 * rename to .jsx if you'd rather write it as JSX.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStorageItem(USER_KEY, null));
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // On mount, re-validate any existing token against the server.
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) {
      setIsLoading(false);
      return;
    }

    fetchCurrentUser()
      .then((freshUser) => {
        setUser(freshUser);
        setStorageItem(USER_KEY, freshUser);
      })
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setUser(null);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const login = useCallback(async (credentials) => {
    setError(null);

    try {
      const { token, user: loggedInUser } = await loginRequest(credentials);
      localStorage.setItem(TOKEN_KEY, token);
      setStorageItem(USER_KEY, loggedInUser);
      setUser(loggedInUser);
      return loggedInUser;
    } catch (err) {
      setError(err.message || "Unable to sign in.");
      throw err;
    }
  }, []);

  const register = useCallback(async (details) => {
    setError(null);

    try {
      const { token, user: newUser } = await registerRequest(details);
      localStorage.setItem(TOKEN_KEY, token);
      setStorageItem(USER_KEY, newUser);
      setUser(newUser);
      return newUser;
    } catch (err) {
      setError(err.message || "Unable to create account.");
      throw err;
    }
  }, []);

  const logout = useCallback(() => {
    logoutRequest().catch(() => {
      // Best-effort — clear local session regardless of server response.
    });
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);

  const value = {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    error,
    login,
    register,
    logout,
  };

  return createElement(AuthContext.Provider, { value }, children);
}

/**
 * useAuth() — read auth state and actions from anywhere in the tree.
 * const { user, isAuthenticated, login, logout } = useAuth();
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an <AuthProvider>");
  }

  return context;
}
