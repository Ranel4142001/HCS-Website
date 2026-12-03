import Navbar from '@/shared/components/layout/Navbar';
import Footer from '@/shared/components/layout/Footer';
import AnnouncementBar from '@/shared/components/layout/AnnouncementBar';
import CookieNotice from '@/shared/components/layout/CookieNotice';
import { FloatingWidgets } from '@/features/quick-answers';

/** Site chrome shared by every marketing page. Pages render only their own <main>. */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      {children}
      <Footer />
      <FloatingWidgets />
      <CookieNotice />
    </>
  );
}
