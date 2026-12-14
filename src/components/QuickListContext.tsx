"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface QuickListContextValue {
  itemsText: string;
  setItemsText: (value: string) => void;
  addItem: (itemName: string) => void;
  lastAddedItem: string | null;
}

const QuickListContext = createContext<QuickListContextValue | null>(null);

export function QuickListProvider({ children }: { children: ReactNode }) {
  const [itemsText, setItemsText] = useState("");
  const [lastAddedItem, setLastAddedItem] = useState<string | null>(null);

  const addItem = useCallback((itemName: string) => {
    const clean = itemName.trim();
    if (!clean) return;

    setItemsText((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return `1x ${clean}`;
      const existingLines = trimmed.split("\n").map((l) => l.trim());
      if (
        existingLines.some(
          (line) => line.toLowerCase() === `1x ${clean}`.toLowerCase()
        )
      ) {
        return prev;
      }
      return `${trimmed}\n1x ${clean}`;
    });

    setLastAddedItem(clean);
    setTimeout(() => {
      setLastAddedItem((curr) => (curr === clean ? null : curr));
    }, 3000);
  }, []);

  return (
    <QuickListContext.Provider
      value={{ itemsText, setItemsText, addItem, lastAddedItem }}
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
