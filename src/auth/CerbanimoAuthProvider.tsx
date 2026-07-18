import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { runtimeConfig } from '../config/runtime';
import {
  cerbanimoSessionDisplayName,
  clearCerbanimoSession,
  readCerbanimoSession,
  startCerbanimoLogin,
  type CerbanimoBridgeUser,
  type CerbanimoSession,
} from './cerbanimoAuth';

interface CerbanimoAuthContextValue {
  session: CerbanimoSession | null;
  user: CerbanimoBridgeUser | null;
  displayName: string | null;
  isAuthenticated: boolean;
  hasApiAccess: boolean;
  tokenSource: 'account' | 'development' | 'none';
  isLoggingIn: boolean;
  error: string | null;
  login: () => Promise<void>;
  logout: () => void;
}

const CerbanimoAuthContext = createContext<CerbanimoAuthContextValue | null>(null);

export function CerbanimoAuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const [session, setSession] = useState<CerbanimoSession | null>(() => readCerbanimoSession());
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async () => {
    setIsLoggingIn(true);
    setError(null);
    try {
      const nextSession = await startCerbanimoLogin();
      setSession(nextSession);
      await queryClient.invalidateQueries({ queryKey: ['cerbanimo'] });
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Cerbanimo sign-in failed.');
    } finally {
      setIsLoggingIn(false);
    }
  }, [queryClient]);

  const logout = useCallback(() => {
    clearCerbanimoSession();
    setSession(null);
    setError(null);
    void queryClient.invalidateQueries({ queryKey: ['cerbanimo'] });
  }, [queryClient]);

  const value = useMemo<CerbanimoAuthContextValue>(() => {
    const isAuthenticated = Boolean(session?.accessToken);
    return {
      session,
      user: session?.user || null,
      displayName: cerbanimoSessionDisplayName(session),
      isAuthenticated,
      hasApiAccess: isAuthenticated || runtimeConfig.insecureStaticTokenEnabled,
      tokenSource: isAuthenticated ? 'account' : runtimeConfig.insecureStaticTokenEnabled ? 'development' : 'none',
      isLoggingIn,
      error,
      login,
      logout,
    };
  }, [error, isLoggingIn, login, logout, session]);

  return <CerbanimoAuthContext.Provider value={value}>{children}</CerbanimoAuthContext.Provider>;
}

export function useCerbanimoAuth(): CerbanimoAuthContextValue {
  const context = useContext(CerbanimoAuthContext);
  if (!context) throw new Error('useCerbanimoAuth must be used within CerbanimoAuthProvider.');
  return context;
}
