import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { SidebarHeader } from './SidebarHeader';
import { Footer } from './Footer';
import { FloatingActionButton } from './FloatingActionButton';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-[#f7f8f4] text-[#202430]">
      <SidebarHeader />
      <div className="flex min-h-screen flex-col min-[1200px]:pl-56">
        <main className="flex-1 w-full overflow-x-clip">{children}</main>
        <Footer />
      </div>
      <FloatingActionButton />
    </div>
  );
}
