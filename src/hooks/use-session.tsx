"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { apiFetch, SESSION_INVALID_EVENT } from "@/lib/api";
import type { SessionUser } from "@/lib/types";

const WARNING_LEAD_MS = 60 * 1000;
// Matches the API's SESSION_IDLE_MS (utils/jwt.ts).
const IDLE_TIMEOUT_MS = 10 * 60 * 1000;
// While the user is active, renew at most this often.
const RENEW_EVERY_MS = 30 * 1000;
const ACTIVITY_EVENTS = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"] as const;

interface SessionState {
  user: SessionUser | null;
  loading: boolean;
  // Epoch ms, not a Date — keeps this a stable primitive for effect deps
  // instead of a new object identity every time it's re-parsed from the API.
  expiresAt: number | null;
  showExpiryWarning: boolean;
}

interface SessionContextValue extends SessionState {
  refresh: () => Promise<void>;
  extendSession: () => Promise<void>;
  logout: () => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | null>(null);

function toEpochMs(value?: string): number | null {
  if (!value) return null;
  const ms = new Date(value).getTime();
  return Number.isNaN(ms) ? null : ms;
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SessionState>({ user: null, loading: true, expiresAt: null, showExpiryWarning: false });
  const warningTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const expiryTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (warningTimer.current) clearTimeout(warningTimer.current);
    if (expiryTimer.current) clearTimeout(expiryTimer.current);
    warningTimer.current = null;
    expiryTimer.current = null;
  }, []);

  const logout = useCallback(async () => {
    clearTimers();
    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } catch {
      // best-effort — the session is being cleared locally regardless
    }
    setState({ user: null, loading: false, expiresAt: null, showExpiryWarning: false });
  }, [clearTimers]);

  // Schedules the "1 minute left" warning and the sign-out. Both first ask the
  // server for the real expiry (which doesn't renew it), because another tab
  // may have kept the shared session alive.
  useEffect(() => {
    clearTimers();
    const expiresAt = state.expiresAt;
    if (!expiresAt) return;
    let cancelled = false;

    async function renewedElsewhere() {
      try {
        const data = await apiFetch<{ expiresAt?: string }>("/auth/me");
        const latest = toEpochMs(data.expiresAt);
        if (cancelled || !latest || latest <= expiresAt!) return false;
        setState((s) => ({ ...s, expiresAt: latest, showExpiryWarning: false }));
        return true;
      } catch {
        return false;
      }
    }

    const msUntilExpiry = expiresAt - Date.now();

    warningTimer.current = setTimeout(async () => {
      if (!(await renewedElsewhere()) && !cancelled) setState((s) => ({ ...s, showExpiryWarning: true }));
    }, Math.max(0, msUntilExpiry - WARNING_LEAD_MS));

    expiryTimer.current = setTimeout(async () => {
      if (!(await renewedElsewhere()) && !cancelled) logout();
    }, Math.max(0, msUntilExpiry));

    return () => {
      cancelled = true;
      clearTimers();
    };
  }, [state.expiresAt, clearTimers, logout]);

  // Renews the session while the user is actually using the page. Stops once
  // the warning is up, so only "Stay logged in" dismisses it.
  const renewing = useRef(false);
  useEffect(() => {
    const expiresAt = state.expiresAt;
    if (!expiresAt || state.showExpiryWarning) return;

    async function onActivity() {
      const remaining = expiresAt! - Date.now();
      if (renewing.current || remaining <= 0 || remaining > IDLE_TIMEOUT_MS - RENEW_EVERY_MS) return;
      renewing.current = true;
      try {
        const data = await apiFetch<{ expiresAt?: string }>("/auth/refresh", { method: "POST" });
        setState((s) => (s.user ? { ...s, expiresAt: toEpochMs(data.expiresAt) } : s));
      } catch {
        // an ended session is handled by SESSION_INVALID_EVENT; anything else retries on the next activity
      } finally {
        renewing.current = false;
      }
    }

    const options = { capture: true, passive: true };
    ACTIVITY_EVENTS.forEach((event) => window.addEventListener(event, onActivity, options));
    return () => ACTIVITY_EVENTS.forEach((event) => window.removeEventListener(event, onActivity, options));
  }, [state.expiresAt, state.showExpiryWarning]);

  useEffect(() => {
    function onSessionInvalid() {
      clearTimers();
      setState({ user: null, loading: false, expiresAt: null, showExpiryWarning: false });
    }
    window.addEventListener(SESSION_INVALID_EVENT, onSessionInvalid);
    return () => window.removeEventListener(SESSION_INVALID_EVENT, onSessionInvalid);
  }, [clearTimers]);

  useEffect(() => {
    let cancelled = false;
    apiFetch<{ user: SessionUser; expiresAt?: string }>("/auth/me")
      .then((data) => {
        if (!cancelled) {
          setState({ user: data.user, loading: false, expiresAt: toEpochMs(data.expiresAt), showExpiryWarning: false });
        }
      })
      .catch(() => {
        if (!cancelled) setState({ user: null, loading: false, expiresAt: null, showExpiryWarning: false });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const refresh = useCallback(async () => {
    setState((s) => ({ ...s, loading: true }));
    try {
      const data = await apiFetch<{ user: SessionUser; expiresAt?: string }>("/auth/me");
      setState({ user: data.user, loading: false, expiresAt: toEpochMs(data.expiresAt), showExpiryWarning: false });
    } catch {
      setState({ user: null, loading: false, expiresAt: null, showExpiryWarning: false });
    }
  }, []);

  const extendSession = useCallback(async () => {
    const data = await apiFetch<{ expiresAt?: string }>("/auth/refresh", { method: "POST" });
    setState((s) => ({ ...s, expiresAt: toEpochMs(data.expiresAt), showExpiryWarning: false }));
  }, []);

  return (
    <SessionContext.Provider value={{ ...state, refresh, extendSession, logout }}>{children}</SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return ctx;
}
