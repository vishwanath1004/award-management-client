import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getToken, setToken as persistToken, clearToken } from "./tokenStorage";
import { loginRequest } from "./authApi";
import { setUnauthorizedHandler } from "../api/httpClient";

const DEFAULT_SESSION_EXPIRED_MESSAGE =
  "Your session expired. Please log in again.";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => getToken());
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const logout = useCallback((message = "") => {
    clearToken();
    setTokenState("");
    setAuthError(message);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler((message) => {
      logout(message || DEFAULT_SESSION_EXPIRED_MESSAGE);
    });

    return () => setUnauthorizedHandler(null);
  }, [logout]);

  const login = useCallback(async (username, password) => {
    setAuthLoading(true);
    setAuthError("");

    try {
      const nextToken = await loginRequest(username, password);
      persistToken(nextToken);
      setTokenState(nextToken);
      return true;
    } catch (error) {
      setAuthError(
        error?.response?.data?.error ||
          error?.message ||
          "Login failed. Please try again."
      );
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const clearAuthError = useCallback(() => setAuthError(""), []);

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(token),
      authLoading,
      authError,
      login,
      logout,
      clearAuthError,
    }),
    [token, authLoading, authError, login, logout, clearAuthError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
