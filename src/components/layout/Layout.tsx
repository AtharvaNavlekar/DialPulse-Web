import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingScrollTop } from './FloatingScrollTop';
import { CookieConsentBanner } from '@/components/common/CookieConsentBanner';

export function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-surface w-full max-w-full overflow-x-clip">
      <Navbar />
      <main className="flex-grow w-full max-w-full overflow-x-clip pt-[4.5rem] sm:pt-20">
        <Outlet />
      </main>
      <Footer />
      <FloatingScrollTop />
      <CookieConsentBanner />
    </div>
  );
}
