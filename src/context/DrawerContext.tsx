import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface DrawerContextValue {
  activeDrawers: number;
  registerDrawerOpen: (open: boolean, id: string) => void;
  hasOpenDrawer: boolean;
}

const DrawerContext = createContext<DrawerContextValue | null>(null);

export function DrawerProvider({ children }: { children: ReactNode }) {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const registerDrawerOpen = useCallback((open: boolean, id: string) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (open && !exists) return [...prev, id];
      if (!open && exists) return prev.filter((item) => item !== id);
      return prev;
    });
  }, []);

  return (
    <DrawerContext.Provider
      value={{
        activeDrawers: openIds.length,
        registerDrawerOpen,
        hasOpenDrawer: openIds.length > 0,
      }}
    >
      {children}
    </DrawerContext.Provider>
  );
}

export function useDrawerState() {
  const ctx = useContext(DrawerContext);
  if (!ctx) {
    throw new Error('useDrawerState must be used within a DrawerProvider');
  }
  return ctx;
}
