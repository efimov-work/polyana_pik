import Footer from '@/components/Footer';
import SiteHeader from '@/components/SiteHeader';
import SectionTransition from '@/components/SectionTransition';

export default function GuideLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader section="guide" />
      <SectionTransition>
        <div>
          {children}
          <Footer />
        </div>
      </SectionTransition>
    </>
  );
}
