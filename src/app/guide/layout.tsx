import Footer from '@/components/Footer';
import SiteHeader from '@/components/SiteHeader';

export default function GuideLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader section="guide" />
      {children}
      <Footer />
    </>
  );
}
