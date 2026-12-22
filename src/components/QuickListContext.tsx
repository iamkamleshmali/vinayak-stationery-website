"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "vinayak_quick_list_items";

interface QuickListContextValue {
  itemsText: string;
  setItemsText: (value: string) => void;
  addItem: (itemName: string) => void;
  lastAddedItem: string | null;
  itemCount: number;
}

const QuickListContext = createContext<QuickListContextValue | null>(null);

export function QuickListProvider({ children }: { children: ReactNode }) {
  const [itemsText, setItemsTextState] = useState("");
  const [lastAddedItem, setLastAddedItem] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) setItemsTextState(saved);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  const setItemsText = useCallback((value: string) => {
    setItemsTextState(value);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const addItem = useCallback((itemName: string) => {
    const clean = itemName.trim();
    if (!clean) return;

    setItemsTextState((prev) => {
      const trimmed = prev.trim();
      let next = prev;
      if (!trimmed) {
        next = `1x ${clean}`;
      } else {
        const existingLines = trimmed.split("\n").map((l) => l.trim());
        if (
          !existingLines.some(
            (line) => line.toLowerCase() === `1x ${clean}`.toLowerCase()
          )
        ) {
          next = `${trimmed}\n1x ${clean}`;
        }
      }
      try {
        window.sessionStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });

    setLastAddedItem(clean);
    setTimeout(() => {
      setLastAddedItem((curr) => (curr === clean ? null : curr));
    }, 3000);
  }, []);

  const itemCount = useMemo(
    () =>
      itemsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean).length,
    [itemsText]
  );

  return (
    <QuickListContext.Provider
      value={{ itemsText, setItemsText, addItem, lastAddedItem, itemCount }}
    >
      {children}
    </QuickListContext.Provider>
  );
}

export function useQuickList(): QuickListContextValue {
  const ctx = useContext(QuickListContext);
  if (!ctx) {
    throw new Error("useQuickList must be used inside QuickListProvider");
  }
  return ctx;
}
