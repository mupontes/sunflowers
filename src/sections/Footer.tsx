import { Heart, Mail, Phone, MapPin } from 'lucide-react';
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

export default function Footer() {
  const { t } = useLanguage();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: t.nav.home, href: '#hero' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.methodology, href: '#methodology' },
    { label: t.nav.certifications, href: '#certifications' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <footer className="bg-gradient-to-br from-seed to-seed-dark text-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="blob-bg w-[500px] h-[500px] bg-sunflower/5 -top-40 -right-40" />
      <div className="blob-bg w-[400px] h-[400px] bg-leaf/5 bottom-0 -left-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer */}
        <div className="py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('#hero'); }} className="flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sunflower to-sunflower-dark flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg">
                <SunflowerIcon className="w-7 h-7 text-seed" />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-tight">Sunflowers</span>
                <p className="text-xs text-white/50 -mt-1 tracking-widest uppercase">English School</p>
              </div>
            </a>
            <p className="text-white/60 max-w-md mb-8 leading-relaxed">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="mailto:contato@sunflowersrp.com.br"
                className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center hover:bg-sunflower hover:text-seed transition-all duration-300 hover:scale-110"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/5516982193634"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center hover:bg-sunflower hover:text-seed transition-all duration-300 hover:scale-110"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">{t.footer.quickLinks}</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-white/60 hover:text-sunflower transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-6">{t.footer.contact}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-sunflower flex-shrink-0 mt-0.5" />
                <a href="mailto:contato@sunflowersrp.com.br" className="text-white/60 hover:text-sunflower transition-colors duration-300">
                  contato@sunflowersrp.com.br
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sunflower flex-shrink-0 mt-0.5" />
                <a href="https://wa.me/5516982193634" className="text-white/60 hover:text-sunflower transition-colors duration-300">
                  +55 16 98219-3634
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sunflower flex-shrink-0 mt-0.5" />
                <span className="text-white/60">
                  Ribeirão Preto, SP
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm text-center sm:text-left">
            {t.footer.copyright}
          </p>
          <p className="text-white/50 text-sm flex items-center gap-1">
            {t.footer.madeWith} <Heart className="w-4 h-4 text-sunflower fill-sunflower" /> {t.footer.forTeaching}
          </p>
        </div>
      </div>
    </footer>
  );
}
