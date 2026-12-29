import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {HEADER_CTA} from '../../config/navigation.ts';
import {ROUTES} from '../../config/routes.ts';
import {Link} from '../../lib/router.tsx';
import {Button} from '../ui/Button.tsx';
import {Container} from '../ui/Container.tsx';
import {Logo} from '../ui/Logo.tsx';
import {ErpMegaMenu} from './ErpMegaMenu.tsx';
import {IndustriesMegaMenu} from './IndustriesMegaMenu.tsx';
import {MainNavigation, type ActiveMegaMenu} from './MainNavigation.tsx';
import {MobileNavigation} from './MobileNavigation.tsx';
import {ServicesMegaMenu} from './ServicesMegaMenu.tsx';

export function Header() {
  const [activeMenu, setActiveMenu] = useState<ActiveMegaMenu>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const cancelClose = useCallback(() => {
    if (closeTimeoutRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    if (typeof window !== 'undefined') {
      closeTimeoutRef.current = window.setTimeout(() => {
        setActiveMenu(null);
      }, 140);
    }
  }, [cancelClose]);

  const closeImmediate = useCallback(() => {
    cancelClose();
    setActiveMenu(null);
  }, [cancelClose]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        closeImmediate();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeImmediate();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
      cancelClose();
    };
  }, [cancelClose, closeImmediate]);

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleClose}
      className="sticky top-0 z-[70] w-full bg-[#013230] border-b border-[#134E4B] shadow-[0_6px_28px_rgba(1,37,35,0.45)]"
    >
      <Container>
        <div className="flex h-16 lg:h-[72px] items-center justify-between gap-6">
          {/* Zone 1: Brand Logo */}
          <Link
            href={ROUTES.HOME}
            onNavigate={closeImmediate}
            aria-label="Klyia Technology Home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6A1F] rounded-md"
          >
            <Logo size="md" theme="dark" />
          </Link>

          {/* Zone 2: Desktop Navigation */}
          <MainNavigation
            activeMenu={activeMenu}
            onOpenMenu={(menu) => {
              cancelClose();
              setActiveMenu(menu);
            }}
            onScheduleClose={scheduleClose}
            onCancelClose={cancelClose}
            onCloseImmediate={closeImmediate}
          />

          {/* Zone 3: Primary Orange CTA + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:inline-flex shrink-0">
              <Button
                href={HEADER_CTA.href}
                variant="primary"
                size="sm"
                nowrap
                onNavigate={closeImmediate}
              >
                {HEADER_CTA.label}
              </Button>
            </div>

            <button
              type="button"
              onClick={() => {
                closeImmediate();
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#134E4B] bg-[#012523] text-[#FFFFFF] hover:border-[#FF6A1F] hover:text-[#FF6A1F] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Deep Teal Mega Menus */}
      <div onMouseEnter={cancelClose}>
        <ErpMegaMenu isOpen={activeMenu === 'erp'} onClose={closeImmediate} />
        <ServicesMegaMenu isOpen={activeMenu === 'services'} onClose={closeImmediate} />
        <IndustriesMegaMenu isOpen={activeMenu === 'industries'} onClose={closeImmediate} />
      </div>

      {/* Deep Teal Mobile Navigation Drawer */}
      <MobileNavigation isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </header>
  );
}
