import { useEffect, useState } from 'react';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { AppShowcase } from './components/AppShowcase.tsx';
import { AboutCompany } from './components/AboutCompany.tsx';
import { PrivacyPolicySection } from './components/PrivacyPolicySection.tsx';
import { FAQSection } from './components/FAQSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { Footer } from './components/Footer.tsx';
import { AppDetailModal } from './components/AppDetailModal.tsx';
import { IOS_APPS, IosAppItem } from './data/iosAppsData.ts';

type PageRoute = 'home' | 'privacy';

function parseLocationState(): { page: PageRoute; appId: string } {
  const path = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash;

  const isValidApp = (id: string | null): id is string =>
    Boolean(id && (id === 'studio' || IOS_APPS.some((a) => a.id === id)));

  if (path.startsWith('/privacy')) {
    const slug = path.replace(/^\/privacy\/?/, '').split('/')[0];
    const queryApp = params.get('app');
    const resolved = isValidApp(slug) ? slug : isValidApp(queryApp) ? queryApp : 'studio';
    return { page: 'privacy', appId: resolved };
  }

  if (hash.startsWith('#privacy')) {
    const hashQuery = hash.includes('?app=') ? hash.split('?app=')[1]?.trim() : 'studio';
    const resolved = isValidApp(hashQuery) ? hashQuery : 'studio';
    return { page: 'privacy', appId: resolved };
  }

  return { page: 'home', appId: 'studio' };
}

export function App() {
  const initialRoute = parseLocationState();
  const [lang, setLang] = useState<'en' | 'vi'>('en');
  const [page, setPage] = useState<PageRoute>(initialRoute.page);
  const [selectedModalApp, setSelectedModalApp] = useState<IosAppItem | null>(null);
  const [selectedPrivacyAppId, setSelectedPrivacyAppId] = useState<string>(initialRoute.appId);
  const [supportPreFillApp, setSupportPreFillApp] = useState<string | undefined>(undefined);
  const [supportPreFillTopic, setSupportPreFillTopic] = useState<
    'support' | 'subscription' | 'privacy-deletion' | 'partnership' | undefined
  >(undefined);

  useEffect(() => {
    const onPopState = () => {
      const next = parseLocationState();
      setPage(next.page);
      setSelectedPrivacyAppId(next.appId);
      if (next.page === 'privacy') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateHome = (sectionId?: string) => {
    const targetUrl = sectionId ? `/#${sectionId}` : '/';
    if (window.location.pathname !== '/' || window.location.search) {
      window.history.pushState(null, '', targetUrl);
    }
    setPage('home');
    setTimeout(() => {
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 30);
  };

  const navigatePrivacy = (appId = 'studio') => {
    const nextUrl = appId && appId !== 'studio' ? `/privacy?app=${appId}` : '/privacy';
    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
    setSelectedPrivacyAppId(appId);
    setPage('privacy');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectPrivacyAppInPage = (appId: string) => {
    setSelectedPrivacyAppId(appId);
    const nextUrl = appId && appId !== 'studio' ? `/privacy?app=${appId}` : '/privacy';
    window.history.replaceState(null, '', nextUrl);
  };

  const handleRequestSupport = (
    appName: string,
    topic: 'support' | 'subscription' | 'privacy-deletion' | 'partnership' = 'support'
  ) => {
    setSupportPreFillApp(appName);
    setSupportPreFillTopic(topic);
    navigateHome('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        lang={lang}
        currentPage={page}
        onNavigateHome={navigateHome}
        onNavigatePrivacy={() => navigatePrivacy('studio')}
      />

      <main className="flex-1">
        {page === 'privacy' ? (
          <PrivacyPolicySection
            lang={lang}
            selectedAppId={selectedPrivacyAppId}
            onSelectAppId={handleSelectPrivacyAppInPage}
            onBackHome={() => navigateHome()}
            onRequestDataDeletion={(appName) => handleRequestSupport(appName, 'privacy-deletion')}
          />
        ) : (
          <>
            <Hero
              lang={lang}
              onChangeLang={setLang}
              onExploreApps={() => navigateHome('apps')}
            />

            <AppShowcase
              lang={lang}
              onSelectAppDetails={(app) => setSelectedModalApp(app)}
              onViewAppPrivacy={(appId) => navigatePrivacy(appId)}
            />

            <AboutCompany lang={lang} />

            <FAQSection lang={lang} />

            <ContactSection
              lang={lang}
              preSelectedApp={supportPreFillApp}
              preSelectedTopic={supportPreFillTopic}
            />
          </>
        )}
      </main>

      <Footer
        lang={lang}
        onChangeLang={setLang}
        onNavigateHome={navigateHome}
        onSelectPrivacyApp={(appId) => navigatePrivacy(appId)}
      />

      <AppDetailModal
        app={selectedModalApp}
        lang={lang}
        onClose={() => setSelectedModalApp(null)}
        onViewPrivacy={(appId) => navigatePrivacy(appId)}
        onRequestSupport={(appName) => handleRequestSupport(appName, 'support')}
      />
    </div>
  );
}

export default App;
