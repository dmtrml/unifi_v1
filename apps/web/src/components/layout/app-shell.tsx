'use client';

import { useEffect, useState } from 'react';
import { AccountDetailDrawer } from '../accounts/account-detail-drawer';
import { TransactionDetailDrawer } from '../transactions/transaction-detail-drawer';
import { PageHeaderActionsProvider, usePageHeaderActions } from './page-header-actions-context';
import { Sidebar } from './sidebar';

interface Props {
  children: React.ReactNode;
}

type ThemeName = 'dark' | 'light';
const THEME_STORAGE_KEY = 'unifi-theme';

export function AppShell({ children }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeName>('dark');

  useEffect(() => {
    const stored = (typeof window !== 'undefined' && localStorage.getItem(THEME_STORAGE_KEY)) as
      | ThemeName
      | null;
    const prefersDark =
      typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = stored ?? (prefersDark ? 'dark' : 'light');
    setTheme(initial);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <PageHeaderActionsProvider>
      <div className="app-shell">
        <Sidebar
          isMobileOpen={sidebarOpen}
          onNavigate={() => setSidebarOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        {sidebarOpen && <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />}
        <div className="app-shell-content">
          <header className="top-nav">
            <button
              type="button"
              className="nav-toggle"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
            <NavHeading />
            <HeaderActionsSlot />
          </header>
          <main className="page-container">{children}</main>
          <AccountDetailDrawer />
          <TransactionDetailDrawer />
        </div>
      </div>
    </PageHeaderActionsProvider>
  );
}

function NavHeading() {
  const { title } = usePageHeaderActions();
  if (!title) return null;
  return <p className="muted">{title}</p>;
}

function HeaderActionsSlot() {
  const { actions } = usePageHeaderActions();
  return <div className="top-nav-actions">{actions}</div>;
}
