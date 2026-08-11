'use client';

import { useState, useEffect } from 'react';
import {
  Avatar,
  Button,
  DropdownMenu,
  AvatarFallback,
  AvatarImage,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuSeparator,
} from '../ui';
import { useTheme } from 'next-themes';
import { usePathname, useRouter } from 'next/navigation';
import { NotificationsDropdown, CommandMenu } from '.';
import { sidebarNavItems } from '@/constants/navigation';
import { useUser } from '@/hooks/useUser';
import { ROUTES } from '@/constants/routes';
import { Search, Sun, Moon, User, Settings, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';

export const Header = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();
  const { displayName, email, initials, avatarUrl, signOut, isDemo } = useUser();

  const handleProfileClick = () => {
    if (isDemo) {
      toast('Available after signup');
      return;
    }
    router.push(ROUTES.profile.settings);
  };

  const [mounted, setMounted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  // Find current page title based on pathname
  const currentNavItem = sidebarNavItems.find((item) =>
    item.href === ROUTES.dashboard.base
      ? pathname === ROUTES.dashboard.base
      : pathname.startsWith(item.href)
  );

  const pageTitle = currentNavItem?.name || 'Overview';

  return (
    <header className="h-18 shrink-0 border-b border-border/50 bg-background/80 backdrop-blur-xl flex items-center px-4 lg:px-8 z-30 sticky top-0 transition-colors">
      {/* Mobile spacing for menu toggle (handled in Sidebar) */}
      <div className="w-10 lg:hidden"></div>

      {/* Page Title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-xl font-semibold text-foreground truncate lg:ml-0 ml-2">
          {pageTitle}
        </h1>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Search Bar - Hidden on mobile, expandable or visible on tablet/desktop */}
        <div
          className="hidden sm:flex relative max-w-md w-64 lg:w-80 group cursor-pointer"
          onClick={() => setSearchOpen(true)}
        >
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-hover:text-primary transition-colors"
            size={16}
          />
          <div className="flex h-10 w-full items-center rounded-xl border border-input bg-muted/50 pl-9 pr-3 text-sm text-muted-foreground shadow-sm transition-all group-hover:border-ring/50">
            Search metrics, reports...
          </div>
          {/* Quick shortcut indicator */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <kbd className="hidden lg:inline-flex items-center justify-center rounded border border-border bg-muted px-1.5 font-mono text-3xs font-medium text-muted-foreground">
              <span className="text-xs">⌘</span>K
            </kbd>
          </div>
        </div>

        {/* Mobile Search Icon */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSearchOpen(true)}
          className="sm:hidden h-10 w-10 rounded-xl text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <Search size={20} />
        </Button>

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          className="h-10 w-10 rounded-xl text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          {mounted ? (
            resolvedTheme === 'dark' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )
          ) : (
            <div className="h-5 w-5" />
          )}
          <span className="sr-only">Toggle theme</span>
        </Button>

        {/* Notification Bell (Stateful component) */}
        <NotificationsDropdown />

        <div className="h-6 w-px bg-border mx-1 hidden sm:block"></div>

        {/* User Avatar */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="p-0 h-auto flex items-center gap-2 hover:bg-transparent hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full sm:rounded-xl"
            >
              <Avatar className="h-9 w-9 border border-border shadow-sm cursor-pointer">
                {avatarUrl && <AvatarImage src={avatarUrl} alt={displayName} />}
                <AvatarFallback className="bg-linear-to-tr from-emerald-400 to-emerald-600 text-white font-medium text-sm">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 mt-2">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{displayName}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {email}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="cursor-pointer"
              onClick={handleProfileClick}
            >
              <User className="mr-2 h-4 w-4" />
              <span>Profile / Account</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer"
              onClick={handleProfileClick}
            >
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
              onClick={signOut}
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>{isDemo ? 'Exit Demo' : 'Log out'}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <CommandMenu open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
};
