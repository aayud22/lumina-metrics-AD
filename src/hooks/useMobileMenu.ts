import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function useMobileMenu() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [prevPathname, setPrevPathname] = useState(pathname);

  // Close mobile menu when pathname changes (React 18 recommended pattern)
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsMobileMenuOpen(false);
  }

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return {
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    toggle: () => setIsMobileMenuOpen((prev) => !prev),
    close: () => setIsMobileMenuOpen(false),
  };
}
