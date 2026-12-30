import { Switch, Route, Redirect, Router as WouterRouter } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AdFreeAccount } from './components/ads/AdFreeAccount';
import { AppLayout } from './components/layout/AppLayout';
import { HomePage } from './pages/HomePage';
import { LetterPage, PathLevelPage, PathPage, PathStepPage, PlacementPage } from './pages/PathRoutes';
import LandingPage from './pages/LandingPage';
import { KanaHubPage } from './pages/KanaHubPage';
import { KanaLearnPage } from './pages/KanaLearnPage';
import { KanaTrainPage } from './pages/KanaTrainPage';
import { KanaReviewPage } from './pages/KanaReviewPage';
import { KanaStatsPage } from './pages/KanaStatsPage';
import { KanaSettingsPage } from './pages/KanaSettingsPage';
import { KanjiHubPage } from './pages/KanjiHubPage';
import { KanjiLearnPage } from './pages/KanjiLearnPage';
import { KanjiTrainPage } from './pages/KanjiTrainPage';
import { KanjiReviewPage } from './pages/KanjiReviewPage';
import { KanjiStatsPage } from './pages/KanjiStatsPage';
import { KanjiSettingsPage } from './pages/KanjiSettingsPage';
import { VocabularyPage } from './pages/VocabularyPage';
import { VocabularyLibraryPage } from './pages/VocabularyLibraryPage';
import { JlptListPage } from './pages/JlptListPage';
import { JlptStudyPage } from './pages/JlptStudyPage';
import { ExamsPage } from './pages/ExamsPage';
import { ExamDetailPage } from './pages/ExamDetailPage';
import { GuidesPage } from './pages/GuidesPage';
import { GuidePage } from './pages/GuidePage';
import { DashboardPage } from './pages/DashboardPage';
import { AboutPage } from './pages/AboutPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { ContactPage } from './pages/ContactPage';
import { CreditsPage } from './pages/CreditsPage';
import { LoginPage } from './pages/LoginPage';
import { SettingsPage } from './pages/SettingsPage';
import NotFound from '@/pages/not-found';
import { Suspense, lazy, useEffect, type ReactNode } from 'react';
import { travel } from './components/scene/travel';
import { applyTheme } from './services/settings/settings.local';
import { ActiveSessionProvider } from './contexts/ActiveSessionContext';
import { usePlatform } from './contexts/PlatformContext';
import { useAccountSync, useJoinedProgress } from './hooks/useAccountSync';
import { useProgressNotSavedNotice } from './hooks/useProgressNotSavedNotice';

const queryClient = new QueryClient();

/** Only on a preview (vite.config.ts); elsewhere neither the route nor the page's file exists. */
const SamplesPage = __SAMPLES__ ? lazy(() => import('./pages/SamplesPage')) : undefined;

function Router() {
  const { accounts, hasLanding } = usePlatform();
  useAccountSync();
  const joined = useJoinedProgress();

  return (
    <Switch>
      {/* The front door: the landing for a newcomer, the study home for whoever studied in this browser.
          The Android app has no landing page; its "/" is the study home (AppShellRoutes). */}
      {hasLanding && (
        <Route path="/">
          <AppLayout>
            <LandingPage key={joined} />
          </AppLayout>
        </Route>
      )}
      {/* Full screen, outside the app shell. Without accounts there is nothing to sign in to. */}
      <Route path="/entrar">{accounts.available ? <LoginPage /> : <Redirect to="/" replace />}</Route>

      {/* Every other route inside the default layout */}
      <Route>
        <AppShellRoutes joined={joined} />
      </Route>
    </Switch>
  );
}

function AppShellRoutes({ joined }: { joined: number }) {
  return (
    <AppLayout>
      <Switch key={joined}>
        {/* Reached only on a platform without the landing page, which otherwise takes "/" above. */}
        <Route path="/" component={HomePage} />
        <Route path="/home" component={HomePage} />
        <Route path="/trilha" component={PathPage} />
        <Route path="/trilha/nivelamento" component={PlacementPage} />
        <Route path="/trilha/cartinha" component={LetterPage} />
        <Route path="/trilha/:level" component={PathLevelPage} />
        <Route path="/trilha/:level/:step" component={PathStepPage} />
        <Route path="/kana" component={KanaHubPage} />
        <Route path="/kana/aprender" component={KanaLearnPage} />
        <Route path="/kana/treinar" component={KanaTrainPage} />
        <Route path="/kana/revisar" component={KanaReviewPage} />
        <Route path="/kana/estatisticas" component={KanaStatsPage} />
        <Route path="/kana/configurar" component={KanaSettingsPage} />
        <Route path="/kanji" component={KanjiHubPage} />
        <Route path="/kanji/aprender" component={KanjiLearnPage} />
        <Route path="/kanji/treinar" component={KanjiTrainPage} />
        <Route path="/kanji/revisar" component={KanjiReviewPage} />
        <Route path="/kanji/estatisticas" component={KanjiStatsPage} />
        <Route path="/kanji/configurar" component={KanjiSettingsPage} />
        {/* The nine planned lessons never got content; old links land on the guides instead. */}
        <Route path="/aulas"><Redirect to="/guias" replace /></Route>
        <Route path="/guias" component={GuidesPage} />
        <Route path="/guias/:slug" component={GuidePage} />
        <Route path="/vocabulario" component={VocabularyLibraryPage} />
        <Route path="/vocabulario/treinar" component={VocabularyPage} />
        <Route path="/vocabulario/jlpt/:level/estudar" component={JlptStudyPage} />
        <Route path="/vocabulario/jlpt/:level" component={JlptListPage} />
        <Route path="/simulados" component={ExamsPage} />
        <Route path="/simulados/:slug" component={ExamDetailPage} />
        <Route path="/progresso" component={DashboardPage} />
        <Route path="/configuracoes" component={SettingsPage} />
        <Route path="/sobre" component={AboutPage} />
        <Route path="/privacidade" component={PrivacyPage} />
        <Route path="/termos" component={TermsPage} />
        <Route path="/contato" component={ContactPage} />
        <Route path="/creditos" component={CreditsPage} />
        {SamplesPage && <Route path="/amostra"><Suspense fallback={null}><SamplesPage /></Suspense></Route>}
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

interface AppProps {
  /** The path to render on the server (build-time prerender); unset in the browser. */
  ssrPath?: string;
  /** What the platform keeps beside the pages, inside the router and the session; it draws nothing on the site. */
  children?: ReactNode;
}

function App({ ssrPath, children }: AppProps = {}) {
  useEffect(() => {
    applyTheme();
  }, []);
  useProgressNotSavedNotice();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ActiveSessionProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')} ssrPath={ssrPath} aroundNav={travel}>
            <Router />
            {children}
          </WouterRouter>
          <AdFreeAccount />
          <Toaster />
        </ActiveSessionProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
