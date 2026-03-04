import { useInternetIdentity } from "./useInternetIdentity";

/**
 * Thin wrapper around useInternetIdentity that exposes a
 * simplified auth API for the admin panel.
 */
export function useAuth() {
  const {
    identity,
    login,
    clear,
    loginStatus,
    isInitializing,
    isLoggingIn,
    isLoginSuccess,
    isLoginError,
  } = useInternetIdentity();

  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  return {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    isLoginSuccess,
    isLoginError,
    loginStatus,
    identity,
    principal: isAuthenticated ? identity.getPrincipal() : null,
    login,
    logout: clear,
  };
}
