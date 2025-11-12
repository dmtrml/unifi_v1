'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/', label: 'Dashboard' },
  { href: '/accounts', label: 'Accounts' },
  { href: '/transactions', label: 'Transactions' },
];

interface SidebarProps {
  isMobileOpen: boolean;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: () => void;
}

export function Sidebar({ isMobileOpen, theme, onToggleTheme, onNavigate }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <aside className={`sidebar ${isMobileOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand">
        <span className="brand-mark" />
        <div>
          <p className="brand-title">UniFi</p>
          <p className="brand-subtitle">Finance</p>
        </div>
      </div>
      <nav className="sidebar-nav">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`sidebar-link ${isActive(link.href) ? 'active' : ''}`}
            onClick={onNavigate}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="sidebar-footer">
        <button type="button" className="theme-toggle" onClick={onToggleTheme}>
          <span aria-hidden className="theme-icon">
            {theme === 'dark' ? '🌙' : '☀️'}
          </span>
          <div>
            <p className="title">Theme</p>
            <p className="muted">{theme === 'dark' ? 'Dark mode' : 'Light mode'}</p>
          </div>
        </button>
      </div>
    </aside>
  );
}
