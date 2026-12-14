/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/common/Logo';
import { headerNavigation } from '@/config/navigation';
import { DesktopDropdown, type OpenMenuType } from '@/components/layout/DesktopDropdown';
import { MobileDrawer } from '@/components/layout/MobileDrawer';

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<OpenMenuType>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const location = useLocation();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setIsMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMouseEnter = (menu: OpenMenuType) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenMenu(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 160);
  };

  const isProductActive =
    location.pathname === '/product' || location.pathname.startsWith('/features');
  const isSolutionsActive =
    location.pathname === '/solutions' || location.pathname.startsWith('/solutions');
  const isResourcesActive =
    location.pathname === '/resources' ||
    location.pathname.startsWith('/resources') ||
    location.pathname === '/faq' ||
    location.pathname.startsWith('/faq') ||
    location.pathname === '/blog' ||
    location.pathname === '/guides' ||
    location.pathname === '/case-studies' ||
    location.pathname === '/compare';
  const isPricingActive = location.pathname === '/pricing';
  const isSecurityActive = location.pathname === '/security';

  return (
    <div ref={navContainerRef} className="sticky top-0 z-50 w-full">
      <header className="w-full bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#D8E0DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center justify-between gap-8 h-14 lg:h-16">
            {/* Zone 1: Single-line Brand Wordmark */}
            <Logo size="md" variant="light" />

            {/* Zone 2: Concise Single-line Navigation Links */}
            <nav
              className="hidden lg:flex items-center gap-1.5 min-w-0"
              aria-label="Main Navigation"
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                id="product-menu-button"
                aria-expanded={openMenu === 'product'}
                aria-haspopup="true"
                aria-controls="product-dropdown-panel"
                aria-current={isProductActive ? 'page' : undefined}
                onMouseEnter={() => handleMouseEnter('product')}
                onClick={() => setOpenMenu(openMenu === 'product' ? null : 'product')}
                className={cn(
                  'group inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                  openMenu === 'product' || isProductActive
                    ? 'bg-[#D9F2EC] text-[#00695C] font-semibold'
                    : 'font-medium text-[#52605C] hover:text-[#18211F] hover:bg-[#F1F5F3]'
                )}
              >
                <span>{headerNavigation.product.title}</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 transition-transform duration-150 shrink-0',
                    openMenu === 'product' ? 'rotate-180 text-[#00695C]' : 'opacity-70'
                  )}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                id="solutions-menu-button"
                aria-expanded={openMenu === 'solutions'}
                aria-haspopup="true"
                aria-controls="solutions-dropdown-panel"
                aria-current={isSolutionsActive ? 'page' : undefined}
                onMouseEnter={() => handleMouseEnter('solutions')}
                onClick={() => setOpenMenu(openMenu === 'solutions' ? null : 'solutions')}
                className={cn(
                  'group inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                  openMenu === 'solutions' || isSolutionsActive
                    ? 'bg-[#D9F2EC] text-[#00695C] font-semibold'
                    : 'font-medium text-[#52605C] hover:text-[#18211F] hover:bg-[#F1F5F3]'
                )}
              >
                <span>{headerNavigation.solutions.title}</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 transition-transform duration-150 shrink-0',
                    openMenu === 'solutions' ? 'rotate-180 text-[#00695C]' : 'opacity-70'
                  )}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                id="resources-menu-button"
                aria-expanded={openMenu === 'resources'}
                aria-haspopup="true"
                aria-controls="resources-dropdown-panel"
                aria-current={isResourcesActive ? 'page' : undefined}
                onMouseEnter={() => handleMouseEnter('resources')}
                onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
                className={cn(
                  'group inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                  openMenu === 'resources' || isResourcesActive
                    ? 'bg-[#D9F2EC] text-[#00695C] font-semibold'
                    : 'font-medium text-[#52605C] hover:text-[#18211F] hover:bg-[#F1F5F3]'
                )}
              >
                <span>{headerNavigation.resources.title}</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 transition-transform duration-150 shrink-0',
                    openMenu === 'resources' ? 'rotate-180 text-[#00695C]' : 'opacity-70'
                  )}
                  aria-hidden="true"
                />
              </button>

              <Link
                to="/security"
                aria-current={isSecurityActive ? 'page' : undefined}
                onMouseEnter={() => setOpenMenu(null)}
                className={cn(
                  'px-3 py-2 rounded-[8px] text-sm whitespace-nowrap shrink-0 transition-colors',
                  isSecurityActive
                    ? 'bg-[#D9F2EC] text-[#00695C] font-semibold'
                    : 'font-medium text-[#52605C] hover:text-[#18211F] hover:bg-[#F1F5F3]'
                )}
              >
                Security
              </Link>

              <Link
                to={headerNavigation.pricing.href}
                aria-current={isPricingActive ? 'page' : undefined}
                onMouseEnter={() => setOpenMenu(null)}
                className={cn(
                  'px-3 py-2 rounded-[8px] text-sm whitespace-nowrap shrink-0 transition-colors',
                  isPricingActive
                    ? 'bg-[#D9F2EC] text-[#00695C] font-semibold'
                    : 'font-medium text-[#52605C] hover:text-[#18211F] hover:bg-[#F1F5F3]'
                )}
              >
                {headerNavigation.pricing.label}
              </Link>
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="hidden lg:flex items-center shrink-0">
              <Link
                to={headerNavigation.cta.href}
                className={cn(
                  'inline-flex items-center justify-center min-h-[40px] h-10 px-4 rounded-[8px] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors active:scale-[0.98]',
                  location.pathname === '/contact'
                    ? 'bg-[#004D40] text-white'
                    : 'bg-[#00695C] hover:bg-[#005449] text-white'
                )}
              >
                {headerNavigation.cta.label}
              </Link>
            </div>

            {/* Mobile Toggle (Clean single icon button, >=44px target) */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <Link
                to={headerNavigation.cta.href}
                className="inline-flex items-center justify-center min-h-[40px] px-3.5 rounded-[8px] text-xs font-semibold bg-[#00695C] hover:bg-[#005449] text-white whitespace-nowrap shrink-0"
              >
                Contact
              </Link>
              <button
                type="button"
                id="mobile-nav-toggle"
                onClick={() => {
                  setIsMobileOpen(!isMobileOpen);
                  setOpenMenu(null);
                }}
                className="w-11 h-11 flex items-center justify-center rounded-[8px] text-[#18211F] hover:bg-[#F1F5F3] transition-colors cursor-pointer shrink-0"
                aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileOpen}
                aria-controls="mobile-nav-drawer"
              >
                {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <DesktopDropdown
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            handleMouseEnter={handleMouseEnter}
            handleMouseLeave={handleMouseLeave}
          />
          <MobileDrawer isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
        </div>
      </header>
    </div>
  );
}
