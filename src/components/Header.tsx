import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CopyContent, Language } from '../data/content';
import { AnimatedLogo } from './AnimatedLogo';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  copy: CopyContent['nav'];
  onOpenAgentModal: () => void;
}

export function Header({
  language,
  onLanguageChange,
  copy,
  onOpenAgentModal,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#about', label: copy.about },
    { href: '#features', label: copy.features },
    { href: '#facilities', label: copy.facilities },
    { href: '#gallery', label: copy.gallery },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'border-b border-[#E2E0D8] bg-[#FCFBF9]/95 text-[#171A18] backdrop-blur-md'
          : 'bg-gradient-to-b from-black/55 to-transparent text-[#FCFBF9]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:h-20">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8AF82]"
        >
          <AnimatedLogo compact />
          <span className="font-display text-xl font-medium tracking-wide sm:text-2xl">
            Finca Bello Horizonte
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`shrink-0 whitespace-nowrap text-sm font-medium transition-colors duration-150 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8AF82] ${
                scrolled
                  ? 'text-[#39403B] hover:text-[#171A18]'
                  : 'text-[#FCFBF9]/90 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switcher + Primary action */}
        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <div
            role="group"
            aria-label="Header language switcher"
            className={`flex items-center rounded-md border p-0.5 text-xs font-medium ${
              scrolled
                ? 'border-[#E2E0D8] bg-[#F6F5F1]'
                : 'border-white/25 bg-black/25'
            }`}
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`cursor-pointer whitespace-nowrap rounded px-2.5 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C8AF82] ${
                language === 'en'
                  ? scrolled
                    ? 'bg-[#1C3227] text-[#FCFBF9]'
                    : 'bg-[#FCFBF9] text-[#171A18]'
                  : scrolled
                    ? 'text-[#525954] hover:text-[#171A18]'
                    : 'text-white/80 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('es')}
              aria-pressed={language === 'es'}
              className={`cursor-pointer whitespace-nowrap rounded px-2.5 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C8AF82] ${
                language === 'es'
                  ? scrolled
                    ? 'bg-[#1C3227] text-[#FCFBF9]'
                    : 'bg-[#FCFBF9] text-[#171A18]'
                  : scrolled
                    ? 'text-[#525954] hover:text-[#171A18]'
                    : 'text-white/80 hover:text-white'
              }`}
            >
              ES
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenAgentModal}
            className={`cursor-pointer shrink-0 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82] ${
              scrolled
                ? 'bg-[#1C3227] text-[#FCFBF9] hover:bg-[#14251C]'
                : 'bg-[#FCFBF9] text-[#171A18] hover:bg-[#EAE7DF]'
            }`}
          >
            {copy.inquire}
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? copy.menuClose : copy.menuOpen}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82] md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E2E0D8] bg-[#FCFBF9] px-5 pb-6 pt-4 text-[#171A18] md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-2 text-base font-medium text-[#171A18] hover:bg-[#F6F5F1]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E2E0D8] pt-4">
            <div
              role="group"
              aria-label="Mobile language switcher"
              className="flex items-center rounded-md border border-[#E2E0D8] bg-[#F6F5F1] p-1 text-xs font-medium"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={language === 'en'}
                className={`min-h-[36px] rounded px-3 py-1.5 ${
                  language === 'en'
                    ? 'bg-[#1C3227] text-[#FCFBF9]'
                    : 'text-[#525954]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('es')}
                aria-pressed={language === 'es'}
                className={`min-h-[36px] rounded px-3 py-1.5 ${
                  language === 'es'
                    ? 'bg-[#1C3227] text-[#FCFBF9]'
                    : 'text-[#525954]'
                }`}
              >
                Español
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAgentModal();
              }}
              className="min-h-[44px] whitespace-nowrap rounded-md bg-[#1C3227] px-4 py-2 text-sm font-medium text-[#FCFBF9]"
            >
              {copy.inquire}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
