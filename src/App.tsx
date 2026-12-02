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

export function App() {
  const [lang, setLang] = useState<'en' | 'vi'>('en');
  const [selectedModalApp, setSelectedModalApp] = useState<IosAppItem | null>(null);
  const [selectedPrivacyAppId, setSelectedPrivacyAppId] = useState<string>('studio');
  const [supportPreFillApp, setSupportPreFillApp] = useState<string | undefined>(undefined);
  const [supportPreFillTopic, setSupportPreFillTopic] = useState<
    'support' | 'subscription' | 'privacy-deletion' | 'partnership' | undefined
  >(undefined);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#privacy?app=')) {
      const appParam = hash.replace('#privacy?app=', '').trim();
      if (appParam === 'studio' || IOS_APPS.some((a) => a.id === appParam)) {
        setSelectedPrivacyAppId(appParam);
        setTimeout(() => {
          document.getElementById('privacy')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenPrivacyForApp = (appId: string) => {
    setSelectedPrivacyAppId(appId);
    scrollToSection('privacy');
  };

  const handleRequestSupport = (
    appName: string,
    topic: 'support' | 'subscription' | 'privacy-deletion' | 'partnership' = 'support'
  ) => {
    setSupportPreFillApp(appName);
    setSupportPreFillTopic(topic);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        lang={lang}
        onExploreApps={() => scrollToSection('apps')}
      />

      <main>
        <Hero
          lang={lang}
          onChangeLang={setLang}
          onExploreApps={() => scrollToSection('apps')}
        />

        <AppShowcase
          lang={lang}
          onSelectAppDetails={(app) => setSelectedModalApp(app)}
          onViewAppPrivacy={handleOpenPrivacyForApp}
        />

        <AboutCompany lang={lang} />

        <PrivacyPolicySection
          lang={lang}
          selectedAppId={selectedPrivacyAppId}
          onSelectAppId={setSelectedPrivacyAppId}
          onRequestDataDeletion={(appName) => handleRequestSupport(appName, 'privacy-deletion')}
        />

        <FAQSection lang={lang} />

        <ContactSection
          lang={lang}
          preSelectedApp={supportPreFillApp}
          preSelectedTopic={supportPreFillTopic}
        />
      </main>

      <Footer
        lang={lang}
        onChangeLang={setLang}
        onSelectPrivacyApp={handleOpenPrivacyForApp}
      />

      <AppDetailModal
        app={selectedModalApp}
        lang={lang}
        onClose={() => setSelectedModalApp(null)}
        onViewPrivacy={handleOpenPrivacyForApp}
        onRequestSupport={(appName) => handleRequestSupport(appName, 'support')}
      />
    </div>
  );
}

export default App;
