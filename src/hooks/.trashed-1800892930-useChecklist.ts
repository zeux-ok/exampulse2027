import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'exampulse2027_checklists_v1';

type ChecklistMap = Record<string, Record<string, boolean>>;

function loadAll(): ChecklistMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function useChecklist(examSlug: string) {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    const all = loadAll();
    return all[examSlug] ?? {};
  });

  useEffect(() => {
    const all = loadAll();
    setCheckedMap(all[examSlug] ?? {});
  }, [examSlug]);

  const toggleItem = useCallback(
    (itemId: string) => {
      setCheckedMap((prev) => {
        const next = { ...prev, [itemId]: !prev[itemId] };
        try {
          const all = loadAll();
          all[examSlug] = next;
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
        } catch {
          // Ignore storage quota errors gracefully
        }
        return next;
      });
    },
    [examSlug]
  );

  const resetChecklist = useCallback(() => {
    setCheckedMap({});
    try {
      const all = loadAll();
      delete all[examSlug];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch {
      // Ignore storage errors
    }
  }, [examSlug]);

  return { checkedMap, toggleItem, resetChecklist };
}
