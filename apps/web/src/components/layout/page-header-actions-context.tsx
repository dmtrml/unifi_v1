'use client';

import { createContext, useContext, useMemo, useState } from 'react';

interface PageHeaderState {
  title: string | null;
  actions: React.ReactNode;
  setTitle: (title: string | null) => void;
  setActions: (node: React.ReactNode) => void;
}

const PageHeaderContext = createContext<PageHeaderState | undefined>(undefined);

export function PageHeaderActionsProvider({ children }: { children: React.ReactNode }) {
  const [title, setTitle] = useState<string | null>(null);
  const [actions, setActions] = useState<React.ReactNode>(null);

  const value = useMemo(
    () => ({ title, actions, setTitle, setActions }),
    [title, actions],
  );

  return <PageHeaderContext.Provider value={value}>{children}</PageHeaderContext.Provider>;
}

export const usePageHeaderActions = () => {
  const ctx = useContext(PageHeaderContext);
  if (!ctx) {
    throw new Error('usePageHeaderActions must be used within PageHeaderActionsProvider');
  }
  return ctx;
};
