'use client';

import Link from 'next/link';
import { Button } from '../ui';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useMobileMenu } from '@/hooks/useMobileMenu';
import { sidebarNavItems } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';

export const Sidebar = () => {
  const pathname = usePathname();
  const { isMobileMenuOpen, toggle, close } = useMobileMenu();

  return (
    <>
      {/* Mobile Menu Button - Shown on small screens only */}
      <Button
        variant="outline"
        size="icon"
        onClick={toggle}
        className="lg:hidden fixed top-3 left-4 z-50 bg-sidebar border-sidebar-border text-sidebar-foreground shadow-sm transition-all hover:bg-sidebar-accent hover:text-sidebar-foreground"
        aria-label="Toggle Menu"
      >
        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </Button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          onClick={close}
          aria-hidden="true"
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`
        fixed lg:static inset-y-0 left-0 z-50 w-70 flex flex-col
        bg-sidebar border-r border-sidebar-border
        transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}
      >
        {/* Logo Section */}
        <div className="h-20 flex items-center px-6 border-b border-sidebar-border">
          <Link
            href={ROUTES.dashboard.base}
            className="flex items-center gap-3 transition-opacity hover:opacity-80"
          >
            <div className="w-10 h-10 bg-linear-to-br from-primary to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-primary-foreground font-bold text-xl tracking-tight">
                L
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-semibold text-sidebar-foreground tracking-tight leading-none">
                Lumina
              </span>
              <span className="text-2xs font-medium text-muted-foreground tracking-wider uppercase mt-1">
                Metrics
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Section */}
        <div className="flex-1 overflow-y-auto py-6 px-4 scrollbar-hide">
          <div className="mb-4 px-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Overview
            </p>
          </div>
          <nav className="space-y-1.5 mb-8">
            {sidebarNavItems.slice(0, 3).map((item) => {
              const isActive =
                item.href === ROUTES.dashboard.base
                  ? pathname === ROUTES.dashboard.base
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={close}
                  className={`
                    group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                    ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                    }
                  `}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <item.icon
                    size={18}
                    className={`transition-colors ${isActive ? 'text-primary' : 'text-sidebar-foreground/50 group-hover:text-sidebar-accent-foreground'}`}
                  />
                  {item.name}
                  {isActive && (
                    <div className="ml-auto w-1 h-4 bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mb-4 px-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Management
            </p>
          </div>
          <nav className="space-y-1.5">
            {sidebarNavItems.slice(3).map((item) => {
              const isActive = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={close}
                  className={`
                    group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                    ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                    }
                  `}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <item.icon
                    size={18}
                    className={`transition-colors ${isActive ? 'text-primary' : 'text-sidebar-foreground/50 group-hover:text-sidebar-accent-foreground'}`}
                  />
                  {item.name}
                  {isActive && (
                    <div className="ml-auto w-1 h-4 bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
};
