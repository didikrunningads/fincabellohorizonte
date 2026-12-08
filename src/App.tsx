import { useEffect, useState } from 'react';
import { CONTENT, Language } from './data/content';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FeaturesSection } from './components/FeaturesSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { PhotoGallery } from './components/PhotoGallery';
import { CtaSection } from './components/CtaSection';
import { PropertyAgentModal } from './components/PropertyAgentModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Footer } from './components/Footer';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [agentModalOpen, setAgentModalOpen] = useState(false);

  const copy = CONTENT[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = copy.metaTitle;
  }, [language, copy.metaTitle]);

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#171A18]">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        copy={copy.nav}
        onOpenAgentModal={() => setAgentModalOpen(true)}
      />

      <main>
        <HeroSection
          language={language}
          copy={copy.hero}
          onOpenAgentModal={() => setAgentModalOpen(true)}
        />

        <AboutSection copy={copy.about} language={language} />

        <FeaturesSection copy={copy.features} language={language} />

        <FacilitiesSection copy={copy.facilities} />

        <PhotoGallery copy={copy.gallery} language={language} />

        <CtaSection
          copy={copy.cta}
          onOpenAgentModal={() => setAgentModalOpen(true)}
        />
      </main>

      <Footer
        copy={copy.footer}
        navCopy={copy.nav}
        onOpenAgentModal={() => setAgentModalOpen(true)}
      />

      <WhatsAppButton copy={copy.whatsapp} />

      <PropertyAgentModal
        isOpen={agentModalOpen}
        onClose={() => setAgentModalOpen(false)}
        language={language}
        copy={copy.modal}
      />
    </div>
  );
}
