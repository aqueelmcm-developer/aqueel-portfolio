'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './ThemeToggle';

export type NavRouteHref = '/' | '/resume' | '/portfolio' | '/insights' | '/contact';

export const navTabs: Array<{ href: NavRouteHref; label: string }> = [
  { href: '/', label: 'About' },
  { href: '/resume', label: 'Resume' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/insights', label: 'Insights' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();

  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="navbar" aria-label="Primary sections">
      <ul className="navbar-list">
        {navTabs.map((tab) => {
          const isActive =
            tab.href === '/'
              ? pathname === '/'
              : pathname === tab.href || pathname.startsWith(`${tab.href}/`);

          return (
            <li key={tab.href} className="navbar-item">
              <Link
                href={tab.href}
                className={`navbar-link ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={handleNavClick}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
        <li className="theme-toggle-item">
          <ThemeToggle />
        </li>
      </ul>
    </nav>
  );
}
