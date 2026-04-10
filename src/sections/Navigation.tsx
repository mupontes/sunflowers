import { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n/LanguageContext';

// Custom Sunflower Icon
const SunflowerIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <circle cx="12" cy="12" r="4" />
    {[...Array(12)].map((_, i) => (
      <ellipse
        key={i}
        cx="12"
        cy="4"
        rx="2"
        ry="5"
        transform={`rotate(${i * 30} 12 12)`}
      />
    ))}
  </svg>
);

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t, language, toggleLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: t.nav.home, href: '#hero' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.methodology, href: '#methodology' },
    { label: t.nav.certifications, href: '#certifications' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-xl shadow-elevated'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 lg:h-20">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#hero');
            }}
            className="flex items-center gap-3 group"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sunflower to-sunflower-dark flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-sunflower">
              <SunflowerIcon className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold text-seed tracking-tight">
                Sunflowers
              </span>
              <span className="text-[10px] text-muted-foreground -mt-1 tracking-widest uppercase">
                English School
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 bg-white/50 backdrop-blur-sm rounded-full px-2 py-1.5 border border-white/60">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="px-4 py-2 rounded-full text-sm font-medium text-seed/80 hover:text-seed hover:bg-sunflower/15 transition-all duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Side - Language + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/70 backdrop-blur-sm border border-white/60 hover:bg-sunflower/15 hover:border-sunflower/30 transition-all duration-300 group"
              title={t.language.switchTo}
            >
              <Globe className="w-4 h-4 text-seed/70 group-hover:text-sunflower-700 transition-colors" />
              <span className="text-sm font-semibold text-seed/80 group-hover:text-seed">
                {language === 'pt-BR' ? t.language.pt : t.language.en}
              </span>
              <span className="text-xs text-muted-foreground">/</span>
              <span className={`text-sm font-medium transition-colors ${language === 'pt-BR' ? 'text-muted-foreground' : 'text-seed/80 group-hover:text-seed'}`}>
                {language === 'pt-BR' ? t.language.en : t.language.pt}
              </span>
            </button>

            {/* CTA Button */}
            <Button
              onClick={() => scrollToSection('#contact')}
              className="bg-gradient-to-r from-sunflower to-sunflower-dark hover:from-sunflower-dark hover:to-sunflower text-seed font-semibold px-6 rounded-full shadow-sunflower hover:shadow-glow transition-all duration-300 hover:-translate-y-0.5"
            >
              {t.nav.cta}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-white/80 backdrop-blur-sm border border-white/60 hover:bg-sunflower/10 transition-all"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-seed" />
            ) : (
              <Menu className="w-5 h-5 text-seed" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 transition-all duration-300 ${
          isMobileMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="mx-4 mt-2 bg-white/95 backdrop-blur-xl rounded-2xl shadow-elevated border border-white/60 p-4">
          {/* Mobile Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center justify-center gap-3 w-full px-4 py-3 mb-4 rounded-xl bg-sunflower/10 hover:bg-sunflower/20 transition-colors"
          >
            <Globe className="w-5 h-5 text-sunflower-700" />
            <span className="font-medium text-seed">
              {language === 'pt-BR' ? 'Português' : 'English'}
            </span>
            <span className="text-muted-foreground">→</span>
            <span className="text-muted-foreground">
              {language === 'pt-BR' ? 'English' : 'Português'}
            </span>
          </button>

          <div className="space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="block px-4 py-3 rounded-xl text-seed hover:bg-sunflower/10 hover:text-sunflower-700 font-medium transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>
          <Button
            onClick={() => scrollToSection('#contact')}
            className="w-full mt-4 bg-gradient-to-r from-sunflower to-sunflower-dark text-seed font-semibold rounded-xl"
          >
            {t.nav.cta}
          </Button>
        </div>
      </div>
    </nav>
  );
}
