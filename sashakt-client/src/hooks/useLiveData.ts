'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { api } from '@/lib/api';

// ─────────────────────────────────────────────────────────────
// useLiveData<T> — Smart Polling Hook
// ─────────────────────────────────────────────────────────────
// Fetches data from a backend endpoint on mount, then silently
// re-fetches on a configurable interval (default: 10s).
//
// CRUCIAL: The `loading` flag is ONLY true during the initial
// mount fetch. All subsequent background polls update `data`
// silently — no loading spinners, no UI flicker. Existing
// Framer Motion levitation animations remain uninterrupted.
// ─────────────────────────────────────────────────────────────

interface UseLiveDataReturn<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useLiveData<T>(
  endpoint: string,
  interval: number = 10000
): UseLiveDataReturn<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // `isReady` is STATE (not a ref) so flipping it triggers re-render
  // and causes the polling effect to re-run and start the interval.
  const [isReady, setIsReady] = useState(false);

  // Ref to latest data — avoids putting `data` in the fetchData
  // dependency array, which would destabilise the setInterval.
  const dataRef = useRef<T | null>(null);

  const fetchData = useCallback(async (isInitial: boolean) => {
    try {
      // Only show loading spinner on the very first fetch
      if (isInitial) {
        setLoading(true);
      }

      const result = await api.get<T>(endpoint);
      setData(result);
      dataRef.current = result;
      // Clear error on success (including background polls)
      setError(null);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An unknown error occurred';
      // Only surface errors on initial fetch or when we have no data yet.
      // Background poll failures are silent when we already have data.
      if (isInitial || dataRef.current === null) {
        setError(message);
      }
    } finally {
      if (isInitial) {
        setLoading(false);
        setIsReady(true); // ← flips state, re-runs polling effect
      }
    }
  }, [endpoint]); // stable: only changes when the endpoint changes

  // Initial mount fetch — also resets when endpoint changes
  useEffect(() => {
    setIsReady(false);
    dataRef.current = null;
    setData(null);
    setError(null);

    fetchData(true);
  }, [fetchData]);

  // Silent background polling via setInterval.
  // `isReady` is in the dependency array so this effect re-runs
  // once the initial fetch completes and flips isReady → true.
  useEffect(() => {
    if (!isReady) return;

    const intervalId = setInterval(() => {
      fetchData(false);
    }, interval);

    return () => clearInterval(intervalId);
  }, [isReady, interval, fetchData]);

  // Manual refetch (for the REFRESH button) — also silent
  const refetch = useCallback(async () => {
    await fetchData(false);
  }, [fetchData]);

  return { data, loading, error, refetch };
}
