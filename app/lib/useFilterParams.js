'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

// Central hook every filter component uses to read/update the URL.
// Keeps all filter state in the URL — no client state duplication, SEO-friendly, shareable links.
export function useFilterParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const get = useCallback((key) => searchParams.get(key) || '', [searchParams]);

  const getList = useCallback(
    (key) => (searchParams.get(key) || '').split(',').filter(Boolean),
    [searchParams]
  );

  const set = useCallback(
    (updates) => {
      const params = new URLSearchParams(searchParams);
      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === undefined || value === '') params.delete(key);
        else params.set(key, value);
      }
      params.delete('page'); // any filter change resets pagination
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const toggleInList = useCallback(
    (key, id) => {
      const current = getList(key);
      const idStr = String(id);
      const updated = current.includes(idStr)
        ? current.filter((v) => v !== idStr)
        : [...current, idStr];
      set({ [key]: updated.join(',') || null });
    },
    [getList, set]
  );

  const remove = useCallback((key, id = null) => {
    if (id === null) {
      set({ [key]: null });
      return;
    }
    const current = getList(key).filter((v) => v !== String(id));
    set({ [key]: current.join(',') || null });
  }, [getList, set]);

  const resetAll = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [router, pathname]);

  return { searchParams, get, getList, set, toggleInList, remove, resetAll };
}
