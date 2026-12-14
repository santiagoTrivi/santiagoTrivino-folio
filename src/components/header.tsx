import { Menu, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Logo } from '@/components/logo';
import { navBarItem } from '@/shared';

export const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-hairline bg-paper/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-3 z-50 rounded-sm bg-ink px-3 py-2 text-sm font-medium text-white"
      >
        Ir al contenido principal
      </a>

      <div
        ref={navRef}
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 sm:px-8"
      >
        <Logo />

        <nav
          aria-label="Principal"
          className="hidden md:flex items-center gap-8"
        >
          {navBarItem.map((navOption) => (
            <a
              key={navOption.item}
              href={navOption.link}
              className="py-2 text-sm font-medium text-muted hover:text-ink transition-colors"
            >
              {navOption.item}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setShowMenu((prev) => !prev)}
          aria-expanded={showMenu}
          aria-controls="mobile-navigation"
          aria-label={showMenu ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline bg-surface text-ink hover:border-ink/30 transition-colors"
        >
          {showMenu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {showMenu && (
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          className="md:hidden border-t border-hairline bg-surface px-6 py-4"
        >
          <ul className="flex flex-col gap-1">
            {navBarItem.map((navOption) => (
              <li key={navOption.item}>
                <a
                  href={navOption.link}
                  onClick={() => setShowMenu(false)}
                  className="block py-2.5 text-base font-medium text-muted hover:text-ink transition-colors"
                >
                  {navOption.item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
