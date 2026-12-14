import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { usePageSEO } from '@/hooks/usePageSEO';
import { useStrings } from '@/contexts/LocaleContext';
import { usePlatform } from '@/contexts/PlatformContext';
import { LandingHero } from '@/components/landing/LandingHero';
import { HowItWorksSection } from '@/components/landing/HowItWorksSection';
import { ProductMockSection } from '@/components/landing/ProductMockSection';
import { LearningPathPreview } from '@/components/landing/LearningPathPreview';
import { GamificationSection } from '@/components/landing/GamificationSection';
import { FeaturesGrid } from '@/components/landing/FeaturesGrid';
import { FAQSection } from '@/components/landing/FAQSection';
import { CTAFinalSection } from '@/components/landing/CTAFinalSection';
import { Footer } from '@/components/layout/Footer';

export default function LandingPage() {
  const { accounts } = usePlatform();
  const { isAuthenticated } = accounts.useCurrentUser();
  const [, setLocation] = useLocation();
  const seo = useStrings().landing.seo;

  useEffect(() => {
    if (isAuthenticated) {
      setLocation('/home');
    }
  }, [isAuthenticated, setLocation]);

  usePageSEO(seo.title, seo.description);

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-20">
        {/* 1. Hero */}
        <LandingHero />

        {/* 2. How it works (NEW) */}
        <section id="how-works">
          <HowItWorksSection />
        </section>

        {/* 3. Product demo */}
        <ProductMockSection />

        {/* 4. Learning path */}
        <section id="learning-path">
          <LearningPathPreview />
        </section>

        {/* 5. Gamification */}
        <GamificationSection />

        {/* 7. Why Pingo Japonês is different */}
        <FeaturesGrid />

        {/* 8. FAQ */}
        <FAQSection />

        {/* 9. Final CTA */}
        <CTAFinalSection />
      </div>
      <Footer />
    </div>
  );
}
