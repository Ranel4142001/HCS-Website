'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandLogo from '@/shared/components/ui/BrandLogo';
import { envConfig } from '@/shared/config/env.config';
import { NAV_LEAD_LINKS, NAV_LINKS, NAV_MENUS, PRIMARY_CTA } from '@/shared/config/navigation';
import { NavDropdown } from './NavDropdown';
import './Navbar.css';

// Search opens only on demand, so its code and styles stay out of every page and load on first use.
// Pointing at or focusing the search button starts that download early, so the dialog still opens at once.
const loadSearchDialog = () => import('./SearchDialog');
const SearchDialog = dynamic(loadSearchDialog, { ssr: false });
const preloadSearchDialog = () => {
  void loadSearchDialog();
};

const MOBILE_BREAKPOINT = 1180; // keep in step with the max-width: 1180px rules in Navbar.css and NavDropdown.css
const CLOSE_DELAY_MS = 150;

// Locks the page behind the open mobile menu. This must be set on <html>, not <body>: html and body
// use overflow-x: clip, so overflow: hidden on body would make body a scroll container and the sticky
// nav would scroll away with it.
function lockPageScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  // The mobile panel starts where the nav ends, which moves when the announcement bar is shown above it.
  const [mobileMenuTop, setMobileMenuTop] = useState<number | undefined>();
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname() ?? '/';
  // The menu marks the page the visitor is on. Service pages live under /solutions but belong to Services.
  const isCurrent = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(`${href}/`) || (href === '/services' && pathname.startsWith('/solutions/'));
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) {
        setIsMobileOpen(false);
        lockPageScroll(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setIsMobileOpen(false);
        setIsSearchOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openMenu = (id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(id);
  };

  const closeMenuSoon = () => {
    closeTimer.current = setTimeout(() => setActiveMenu(null), CLOSE_DELAY_MS);
  };

  const closeAll = () => {
    setIsMobileOpen(false);
    setActiveMenu(null);
    setIsSearchOpen(false);
    lockPageScroll(false);
  };

  const toggleMobile = () => {
    const next = !isMobileOpen;
    if (next) setMobileMenuTop(navRef.current?.getBoundingClientRect().bottom);
    setIsMobileOpen(next);
    lockPageScroll(next);
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`mdl-nav ${isScrolled ? 'mdl-nav--scrolled' : ''} ${isMobileOpen ? 'mdl-nav--menu-open' : ''}`}
        id="nav"
      >
        <div className="mdl-nav__inner">
          <Link href="/" className="mdl-nav__logo" onClick={closeAll} aria-label="HealthCredSTAT Home">
            <BrandLogo width={232} height={58} className="mdl-nav__logo-img" loading="eager" />
          </Link>

          <div
            className={`mdl-nav__menu ${isMobileOpen ? 'mdl-nav__menu--open' : ''}`}
            style={isMobileOpen && mobileMenuTop !== undefined ? { top: mobileMenuTop } : undefined}
          >
            <div className="mdl-nav__links">
              {NAV_LEAD_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`mdl-nav__plain-link${isCurrent(link.href) ? ' is-current' : ''}`}
                  aria-current={isCurrent(link.href) ? 'page' : undefined}
                  onClick={closeAll}
                >
                  {link.label}
                </Link>
              ))}
              {NAV_MENUS.map((menu) => (
                <NavDropdown
                  key={menu.id}
                  menu={menu}
                  isOpen={activeMenu === menu.id}
                  onOpen={() => openMenu(menu.id)}
                  onClose={closeMenuSoon}
                  onToggle={() => setActiveMenu(activeMenu === menu.id ? null : menu.id)}
                  onNavigate={closeAll}
                  isCurrent={menu.groups.some((g) => g.links.some((l) => isCurrent(l.href)))}
                />
              ))}
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`mdl-nav__plain-link${isCurrent(link.href) ? ' is-current' : ''}`}
                  aria-current={isCurrent(link.href) ? 'page' : undefined}
                  onClick={closeAll}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mdl-nav__actions">
              <button
                type="button"
                className="mdl-nav__search-btn"
                onClick={() => setIsSearchOpen(true)}
                onPointerEnter={preloadSearchDialog}
                onFocus={preloadSearchDialog}
                aria-label="Search"
                title="Search (Ctrl + K)"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <span className="mdl-nav__search-label">Search</span>
              </button>

              <div className="mdl-nav__divider" />

              <Link href={PRIMARY_CTA.href} className="mdl-nav__btn-touch" onClick={closeAll}>
                {PRIMARY_CTA.label}
              </Link>

              <Link href={envConfig.signInUrl} className="mdl-nav__signin" onClick={closeAll}>
                Sign in
              </Link>
            </div>
          </div>

          <button
            className="mdl-nav__hamburger"
            aria-label="Toggle menu"
            aria-expanded={isMobileOpen}
            onClick={toggleMobile}
          >
            {isMobileOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
            )}
          </button>
        </div>
      </nav>

      {isSearchOpen && <SearchDialog onClose={() => setIsSearchOpen(false)} onNavigate={closeAll} />}
    </>
  );
};

export default Navbar;
