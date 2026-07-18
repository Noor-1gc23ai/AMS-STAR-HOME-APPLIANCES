"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { apiFetch } from "@/lib/fetcher";

// ─────────────────────────────────────────────────────────────────────────────
// Lightweight client-side data cache (SWR-style).
//
// Why this exists: every dashboard/shop/admin page was calling its own
// `useEffect(() => fetch(...), [])`, which means the moment you navigate away
// and back, React unmounts the component, throws the previous result away,
// and you sit through the full loading skeleton again — even for data that
// hasn't changed. That's the biggest single cause of the "every button feels
// slow" experience.
//
// This hook keeps successful responses in a module-scoped cache for the
// lifetime of the browser tab. Revisiting a route renders the cached data
// immediately (no spinner) while quietly revalidating in the background —
// the same "stale-while-revalidate" model used by SWR / TanStack Query.
// ─────────────────────────────────────────────────────────────────────────────

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const cache = new Map<string, CacheEntry<unknown>>();
const inFlight = new Map<string, Promise<unknown>>();
const listeners = new Map<string, Set<() => void>>();

function notify(key: string) {
  listeners.get(key)?.forEach((fn) => fn());
}

/** Clear one cached key (e.g. after a mutation) or the whole cache. */
export function invalidateApiCache(key?: string) {
  if (key) {
    cache.delete(key);
    notify(key);
  } else {
    cache.clear();
    listeners.forEach((_, k) => notify(k));
  }
}

/** Seed the cache directly — handy for optimistic updates after a mutation. */
export function setApiCache<T>(key: string, data: T) {
  cache.set(key, { data, timestamp: Date.now() });
  notify(key);
}

interface UseApiQueryOptions {
  /** Skip fetching entirely, e.g. while a dependent id is still unknown. */
  enabled?: boolean;
  /** How long cached data is considered fresh before a silent revalidation. Default 30s. */
  staleTime?: number;
}

interface UseApiQueryResult<T> {
  data: T | undefined;
  isLoading: boolean;
  isValidating: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useApiQuery<T>(
  key: string | null,
  options: UseApiQueryOptions = {}
): UseApiQueryResult<T> {
  const { enabled = true, staleTime = 30_000 } = options;
  const cached = key ? (cache.get(key) as CacheEntry<T> | undefined) : undefined;

  const [data, setData] = useState<T | undefined>(cached?.data);
  const [isLoading, setIsLoading] = useState(!cached && enabled && !!key);
  const [isValidating, setIsValidating] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const mounted = useRef(true);

  const load = useCallback(
    async (background: boolean) => {
      if (!key) return;

      const existing = inFlight.get(key);
      if (existing) {
        await existing;
        return;
      }

      if (background) setIsValidating(true);
      else setIsLoading(true);

      const promise = apiFetch<T>(key)
        .then((result) => {
          setApiCache(key, result);
          if (mounted.current) {
            setData(result);
            setError(null);
          }
          return result;
        })
        .catch((err: Error) => {
          if (mounted.current) setError(err);
          throw err;
        })
        .finally(() => {
          inFlight.delete(key);
          if (mounted.current) {
            setIsLoading(false);
            setIsValidating(false);
          }
        });

      inFlight.set(key, promise);
      await promise.catch(() => {});
    },
    [key]
  );

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (!key || !enabled) return;

    const onExternalUpdate = () => {
      const entry = cache.get(key) as CacheEntry<T> | undefined;
      if (entry) setData(entry.data);
    };
    const set = listeners.get(key) ?? new Set();
    set.add(onExternalUpdate);
    listeners.set(key, set);

    const entry = cache.get(key) as CacheEntry<T> | undefined;
    const isStale = !entry || Date.now() - entry.timestamp > staleTime;

    if (entry) {
      setData(entry.data);
      setIsLoading(false);
      if (isStale) void load(true);
    } else {
      void load(false);
    }

    return () => {
      listeners.get(key)?.delete(onExternalUpdate);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled, staleTime]);

  const refetch = useCallback(async () => {
    if (key) await load(true);
  }, [key, load]);

  return { data, isLoading, isValidating, error, refetch };
}
