import { Switch, Route, Router as WouterRouter } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Spinner } from '@/components/ui/spinner';
import { AppLayout } from './components/layout/AppLayout';
import LandingPage from './pages/LandingPage';
import { lazy, Suspense, useEffect } from 'react';
import { applyTheme } from './services/settings/settings.local';
import { ActiveSessionProvider } from './contexts/ActiveSessionContext';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const KanaHubPage = lazy(() => import('./pages/KanaHubPage').then((m) => ({ default: m.KanaHubPage })));
const KanaLearnPage = lazy(() => import('./pages/KanaLearnPage').then((m) => ({ default: m.KanaLearnPage })));
const KanaTrainPage = lazy(() => import('./pages/KanaTrainPage').then((m) => ({ default: m.KanaTrainPage })));
const KanaReviewPage = lazy(() => import('./pages/KanaReviewPage').then((m) => ({ default: m.KanaReviewPage })));
const KanaStatsPage = lazy(() => import('./pages/KanaStatsPage').then((m) => ({ default: m.KanaStatsPage })));
const KanaSettingsPage = lazy(() => import('./pages/KanaSettingsPage').then((m) => ({ default: m.KanaSettingsPage })));
const KanjiHubPage = lazy(() => import('./pages/KanjiHubPage').then((m) => ({ default: m.KanjiHubPage })));
const KanjiLearnPage = lazy(() => import('./pages/KanjiLearnPage').then((m) => ({ default: m.KanjiLearnPage })));
const KanjiTrainPage = lazy(() => import('./pages/KanjiTrainPage').then((m) => ({ default: m.KanjiTrainPage })));
const KanjiReviewPage = lazy(() => import('./pages/KanjiReviewPage').then((m) => ({ default: m.KanjiReviewPage })));
const KanjiStatsPage = lazy(() => import('./pages/KanjiStatsPage').then((m) => ({ default: m.KanjiStatsPage })));
const KanjiSettingsPage = lazy(() => import('./pages/KanjiSettingsPage').then((m) => ({ default: m.KanjiSettingsPage })));
const VocabularyPage = lazy(() => import('./pages/VocabularyPage').then((m) => ({ default: m.VocabularyPage })));
const VocabularyLibraryPage = lazy(() => import('./pages/VocabularyLibraryPage').then((m) => ({ default: m.VocabularyLibraryPage })));
const AulasExtrasPage = lazy(() => import('./pages/AulasExtrasPage').then((m) => ({ default: m.AulasExtrasPage })));
const ExamsPage = lazy(() => import('./pages/ExamsPage').then((m) => ({ default: m.ExamsPage })));
const ExamDetailPage = lazy(() => import('./pages/ExamDetailPage').then((m) => ({ default: m.ExamDetailPage })));
const DashboardPage = lazy(() => import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const SettingsPage = lazy(() => import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })));
const NotFound = lazy(() => import('@/pages/not-found'));

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Spinner className="text-3xl text-muted-foreground" />
    </div>
  );
}

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      {/* Rotas full-screen, sem o shell do app */}
      <Route path="/" component={LandingPage} />
      <Route path="/entrar">
        <Suspense fallback={<RouteFallback />}>
          <LoginPage />
        </Suspense>
      </Route>

      {/* Demais rotas dentro do layout padrão */}
      <Route>
        <AppShellRoutes />
      </Route>
    </Switch>
  );
}

function AppShellRoutes() {
  return (
    <AppLayout>
      <Suspense fallback={<RouteFallback />}>
        <Switch>
          <Route path="/home" component={HomePage} />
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
          <Route path="/aulas" component={AulasExtrasPage} />
          <Route path="/vocabulario" component={VocabularyLibraryPage} />
          <Route path="/vocabulario/treinar" component={VocabularyPage} />
          <Route path="/simulados" component={ExamsPage} />
          <Route path="/simulados/:slug" component={ExamDetailPage} />
          <Route path="/progresso" component={DashboardPage} />
          <Route path="/configuracoes" component={SettingsPage} />
          <Route path="/sobre" component={AboutPage} />
          <Route path="/privacidade" component={PrivacyPage} />
          <Route path="/termos" component={TermsPage} />
          <Route path="/contato" component={ContactPage} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </AppLayout>
  );
}

function App() {
  useEffect(() => {
    applyTheme();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ActiveSessionProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
          <Toaster />
        </ActiveSessionProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
