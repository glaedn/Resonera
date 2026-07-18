import { runtimeConfig } from '../config/runtime';

const SESSION_KEY = 'resonera_cerbanimo_session';

export interface CerbanimoBridgeUser {
  sub?: string;
  name?: string;
  nickname?: string;
  email?: string;
  picture?: string;
}

export interface CerbanimoSession {
  tokenType: 'Bearer';
  accessToken: string;
  expiresAt?: string | number | null;
  audience?: string;
  user?: CerbanimoBridgeUser;
}

interface BridgeSuccess extends CerbanimoSession {
  type: 'CERBANIMO_AUTH_BRIDGE_SUCCESS';
  nonce: string;
}

interface BridgeError {
  type: 'CERBANIMO_AUTH_BRIDGE_ERROR';
  nonce: string;
  error?: string;
  errorDescription?: string;
  message?: string;
}

type BridgeMessage = BridgeSuccess | BridgeError;

export function normalizeOrigin(value: string): string {
  const candidate = value.trim();
  if (!candidate) return '';
  try {
    return new URL(candidate).origin;
  } catch {
    return candidate.replace(/\/+$/, '');
  }
}

export function isSessionExpired(expiresAt: CerbanimoSession['expiresAt'], now = Date.now()): boolean {
  if (!expiresAt) return false;
  const expiry =
    typeof expiresAt === 'number'
      ? expiresAt < 1_000_000_000_000
        ? expiresAt * 1000
        : expiresAt
      : Date.parse(expiresAt);
  return Number.isFinite(expiry) && expiry <= now;
}

export function isBridgeMessage(value: unknown): value is BridgeMessage {
  if (!value || typeof value !== 'object') return false;
  const message = value as Partial<BridgeMessage>;
  if (message.type === 'CERBANIMO_AUTH_BRIDGE_ERROR') return typeof message.nonce === 'string';
  return (
    message.type === 'CERBANIMO_AUTH_BRIDGE_SUCCESS' &&
    message.tokenType === 'Bearer' &&
    typeof message.accessToken === 'string' &&
    message.accessToken.length > 0 &&
    typeof message.nonce === 'string'
  );
}

function browserSessionStorage(): Storage | null {
  if (typeof window === 'undefined' || !window.sessionStorage) return null;
  return window.sessionStorage;
}

export function readCerbanimoSession(): CerbanimoSession | null {
  const storage = browserSessionStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as CerbanimoSession;
    if (!session.accessToken || session.tokenType !== 'Bearer' || isSessionExpired(session.expiresAt)) {
      clearCerbanimoSession();
      return null;
    }
    return session;
  } catch {
    clearCerbanimoSession();
    return null;
  }
}

export function writeCerbanimoSession(session: CerbanimoSession): void {
  browserSessionStorage()?.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearCerbanimoSession(): void {
  browserSessionStorage()?.removeItem(SESSION_KEY);
}

export function cerbanimoSessionDisplayName(session: CerbanimoSession | null): string | null {
  return session?.user?.name || session?.user?.nickname || session?.user?.email || null;
}

export function currentCerbanimoAccessToken(): string {
  return readCerbanimoSession()?.accessToken || runtimeConfig.apiToken;
}

export function startCerbanimoLogin(): Promise<CerbanimoSession> {
  if (typeof window === 'undefined' || typeof window.open !== 'function') {
    return Promise.reject(new Error('Cerbanimo account sign-in is currently available in Resonera web.'));
  }

  const nonce = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const cerbanimoOrigin = normalizeOrigin(runtimeConfig.cerbanimoWebUrl);
  const returnOrigin = window.location.origin;
  const loginUrl = `${cerbanimoOrigin}/auth/bridge/start?return_origin=${encodeURIComponent(returnOrigin)}&nonce=${encodeURIComponent(nonce)}`;
  const popup = window.open(loginUrl, 'cerbanimo-login', 'width=520,height=720');
  if (!popup) {
    return Promise.reject(
      new Error('Resonera could not open Cerbanimo sign-in. Allow popups for this site and try again.')
    );
  }
  const loginPopup = popup;

  return new Promise((resolve, reject) => {
    const closeCheck = window.setInterval(() => {
      if (loginPopup.closed) {
        cleanup();
        reject(new Error('Cerbanimo sign-in was closed before it completed.'));
      }
    }, 500);
    const timeout = window.setTimeout(() => {
      cleanup();
      loginPopup.close();
      reject(new Error('Cerbanimo sign-in timed out before returning an account session.'));
    }, 120_000);

    function cleanup() {
      window.clearInterval(closeCheck);
      window.clearTimeout(timeout);
      window.removeEventListener('message', handleMessage);
    }

    function handleMessage(event: MessageEvent<unknown>) {
      if (event.origin !== cerbanimoOrigin || !isBridgeMessage(event.data) || event.data.nonce !== nonce) return;
      cleanup();
      loginPopup.close();

      if (event.data.type === 'CERBANIMO_AUTH_BRIDGE_ERROR') {
        reject(
          new Error(
            event.data.errorDescription || event.data.message || event.data.error || 'Cerbanimo sign-in failed.'
          )
        );
        return;
      }

      const session: CerbanimoSession = {
        tokenType: event.data.tokenType,
        accessToken: event.data.accessToken,
        expiresAt: event.data.expiresAt,
        audience: event.data.audience,
        user: event.data.user,
      };
      writeCerbanimoSession(session);
      resolve(session);
    }

    window.addEventListener('message', handleMessage);
    loginPopup.focus();
  });
}
