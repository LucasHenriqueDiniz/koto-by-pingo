import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { usePageSEO } from '@/hooks/usePageSEO';
import { useStrings } from '@/contexts/LocaleContext';
import { usePlatform } from '@/contexts/PlatformContext';
import { hasStudied } from '@/services/progress/progress.local';
import { LandingHero } from '@/components/landing/LandingHero';
import { PathStart } from '@/components/landing/PathStart';
import {
  FaqSection, FeaturesSection, HowSection, LastCallSection, LevelsSection, TrainingSection, WordsSection,
} from '@/components/landing/LandingSections';
import { HomePage } from './HomePage';

/**
 * The front door. A newcomer gets the invitation, with the path right under it; whoever already studied in this
 * browser gets the study home, with what to continue. The prerendered page is the invitation, the one a search
 * engine reads (index.html hides it for a returning learner until the app starts).
 */
export default function LandingPage() {
  const { accounts } = usePlatform();
  const { isAuthenticated } = accounts.useCurrentUser();
  const [, setLocation] = useLocation();
  // Read once: answering the invitation must not swap the page under the learner's finger.
  const [returning] = useState(hasStudied);

  useEffect(() => {
    if (isAuthenticated) {
      setLocation('/home');
    }
  }, [isAuthenticated, setLocation]);

  if (isAuthenticated) {
    return null;
  }

  return returning ? <HomePage /> : <Landing />;
}

function Landing() {
  const seo = useStrings().landing.seo;
  usePageSEO(seo.title, seo.description);

  return (
    <div data-landing>
      <LandingHero />
      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pt-14 lg:pt-24 grid grid-cols-[minmax(0,1fr)] gap-20 lg:gap-28">
        <PathStart />
        <LevelsSection />
        <WordsSection />
        <TrainingSection />
        <HowSection />
        <FeaturesSection />
        <FaqSection />
        <LastCallSection />
      </div>
    </div>
  );
}
