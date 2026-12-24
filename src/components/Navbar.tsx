import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { ThemeMode } from '../App';
import { PROFILE } from '../data/resume';

const NAV_LINKS = [
  { id: 'experience', label: 'Experience' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'architecture', label: 'Projects' },
  { id: 'competencies', label: 'Pillars' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [activeId, setActiveId] = useState<string>('top');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = ['top', ...NAV_LINKS.map((l) => l.id)];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'top';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDark = theme === 'dark';

  return (
    <header className="no-print fixed top-0 left-0 right-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface-translucent)] px-4 py-2.5 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.16)]"
      >
        {/* Left Wordmark */}
        <a
          href="#top"
          className="font-mono-label text-sm font-bold tracking-[0.2em] text-[var(--emerald)] transition-opacity hover:opacity-85"
        >
          {PROFILE.brandMark}
        </a>

        {/* Desktop Inline Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--emerald)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                  }`}
                >
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions: Theme Switcher + Hire Me */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to white mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to White Mode' : 'Switch to Dark Mode'}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--elevated)] px-3 font-mono-label text-[11px] font-medium text-[var(--text)] transition-colors hover:border-[var(--emerald)] hover:text-[var(--emerald)]"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#fbbf24]" />
                <span className="hidden sm:inline">White</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--emerald)]" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--emerald)]/40 bg-[var(--emerald-tint)] px-4 py-1.5 text-xs font-medium text-[var(--emerald)] transition-all hover:border-[var(--emerald)] hover:bg-[var(--emerald-btn)] hover:text-[#03140c]"
          >
            Hire Me
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--elevated)] text-[var(--text)] transition-colors hover:border-[var(--line-strong)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-xl border border-[var(--line)] bg-[var(--surface-translucent)] p-3 backdrop-blur-md shadow-2xl lg:hidden">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--elevated)] text-[var(--emerald)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--elevated)]/60 hover:text-[var(--text)]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[var(--emerald)]" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
};
