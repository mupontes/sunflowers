import { useEffect, useRef } from 'react';
import { ArrowRight, BookOpen, MessageCircle, Award, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY;
        const parallaxElements = heroRef.current.querySelectorAll('.parallax');
        parallaxElements.forEach((el) => {
          (el as HTMLElement).style.transform = `translateY(${scrollY * 0.2}px)`;
        });
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-sunflower-50 via-white to-leaf-50" />
      
      {/* Animated Blobs */}
      <div className="blob-bg w-[600px] h-[600px] bg-sunflower/20 -top-40 -right-40 animate-pulse-slow" />
      <div className="blob-bg w-[500px] h-[500px] bg-leaf/15 bottom-20 -left-40 animate-float-slow" />
      <div className="blob-bg w-[300px] h-[300px] bg-amber-300/20 top-1/2 right-1/4 animate-float" />
      
      {/* Floating Sunflowers */}
      <div className="parallax absolute top-28 right-16 w-28 h-28 opacity-25">
        <svg viewBox="0 0 100 100" className="w-full h-full animate-float">
          <circle cx="50" cy="50" r="15" fill="#5D4037" />
          {[...Array(12)].map((_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="20"
              rx="8"
              ry="18"
              fill="#F4B41A"
              transform={`rotate(${i * 30} 50 50)`}
            />
          ))}
        </svg>
      </div>
      
      <div className="parallax absolute bottom-48 left-12 w-20 h-20 opacity-20">
        <svg viewBox="0 0 100 100" className="w-full h-full animate-float" style={{ animationDelay: '1.5s' }}>
          <circle cx="50" cy="50" r="15" fill="#5D4037" />
          {[...Array(12)].map((_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="20"
              rx="8"
              ry="18"
              fill="#F4B41A"
              transform={`rotate(${i * 30} 50 50)`}
            />
          ))}
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-sunflower/20 shadow-soft">
              <Sparkles className="w-4 h-4 text-sunflower" />
              <span className="text-sm font-medium text-seed">{t.hero.badge}</span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-seed leading-[0.95] tracking-tight">
              {t.hero.title}{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-gradient-hero">{t.hero.highlight}</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 8C50 2 150 2 198 8" stroke="#F4B41A" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed">
              {t.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="group relative overflow-hidden bg-gradient-to-r from-sunflower to-sunflower-dark hover:from-sunflower-dark hover:to-sunflower text-seed font-semibold px-8 py-6 text-lg rounded-full shadow-sunflower hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
              >
                <span className="relative z-10 flex items-center">
                  {t.hero.ctaPrimary}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
              <Button
                onClick={scrollToAbout}
                variant="outline"
                size="lg"
                className="border-2 border-leaf/30 text-leaf hover:bg-leaf hover:text-white hover:border-leaf font-semibold px-8 py-6 text-lg rounded-full transition-all duration-300"
              >
                {t.hero.ctaSecondary}
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 pt-4">
              {[
                { icon: BookOpen, value: '40', label: t.hero.stats.years, color: 'bg-sunflower/20 text-sunflower-700' },
                { icon: MessageCircle, value: '100%', label: t.hero.stats.conversation, color: 'bg-leaf/20 text-leaf' },
                { icon: Award, value: '6+', label: t.hero.stats.certifications, color: 'bg-seed/20 text-seed' },
              ].map((stat, index) => (
                <div 
                  key={stat.label}
                  className="flex items-center gap-3 p-4 bg-white/70 backdrop-blur-sm rounded-2xl border border-white/60 shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-2xl text-seed font-serif">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Decorative Circles */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sunflower/20 to-leaf/20 animate-pulse-slow" />
              <div className="absolute inset-6 rounded-full bg-gradient-to-br from-sunflower/15 to-leaf/15" />
              <div className="absolute inset-12 rounded-full bg-gradient-to-br from-sunflower/10 to-leaf/10" />
              
              {/* Main Sunflower */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-4/5 h-4/5 animate-float">
                  {/* Petals */}
                  {[...Array(16)].map((_, i) => (
                    <ellipse
                      key={i}
                      cx="100"
                      cy="30"
                      rx="12"
                      ry="35"
                      fill="#F4B41A"
                      transform={`rotate(${i * 22.5} 100 100)`}
                    />
                  ))}
                  {/* Inner petals */}
                  {[...Array(16)].map((_, i) => (
                    <ellipse
                      key={`inner-${i}`}
                      cx="100"
                      cy="45"
                      rx="8"
                      ry="22"
                      fill="#F9D423"
                      transform={`rotate(${i * 22.5 + 11.25} 100 100)`}
                    />
                  ))}
                  {/* Center */}
                  <circle cx="100" cy="100" r="38" fill="#5D4037" />
                  {/* Seeds pattern */}
                  {[...Array(15)].map((_, i) => (
                    <circle
                      key={`seed-${i}`}
                      cx={100 + 18 * Math.cos((i * 24 * Math.PI) / 180)}
                      cy={100 + 18 * Math.sin((i * 24 * Math.PI) / 180)}
                      r="3"
                      fill="#8D6E63"
                    />
                  ))}
                </svg>
              </div>

              {/* Floating Cards */}
              <div className="absolute top-8 right-0 bg-white/90 backdrop-blur-sm rounded-2xl shadow-elevated p-4 animate-float border border-white/60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sunflower to-sunflower-dark flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-seed text-sm">{t.hero.stats.conversation}</p>
                    <p className="text-xs text-muted-foreground">Main Focus</p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-24 left-0 bg-white/90 backdrop-blur-sm rounded-2xl shadow-elevated p-4 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-leaf to-leaf-dark flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-seed text-sm">Certified</p>
                    <p className="text-xs text-muted-foreground">International</p>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 -right-4 bg-white/90 backdrop-blur-sm rounded-2xl shadow-elevated p-4 animate-float" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-seed to-seed-dark flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-seed text-sm">40 {t.hero.stats.years}</p>
                    <p className="text-xs text-muted-foreground">Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
