import { useEffect, useRef, useState } from 'react';
import { Check, Clock, Users, Plane, Briefcase, GraduationCap, BookOpen, Sparkles } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Methodology() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Plane,
      title: t.methodology.services.travel.title,
      description: t.methodology.services.travel.description,
      color: 'from-sky-400 to-sky-500',
      bgColor: 'bg-sky-50',
    },
    {
      icon: Briefcase,
      title: t.methodology.services.business.title,
      description: t.methodology.services.business.description,
      color: 'from-sunflower to-sunflower-dark',
      bgColor: 'bg-sunflower-50',
    },
    {
      icon: GraduationCap,
      title: t.methodology.services.exams.title,
      description: t.methodology.services.exams.description,
      color: 'from-leaf to-leaf-dark',
      bgColor: 'bg-leaf-50',
    },
    {
      icon: BookOpen,
      title: t.methodology.services.school.title,
      description: t.methodology.services.school.description,
      color: 'from-seed to-seed-dark',
      bgColor: 'bg-seed/5',
    },
  ];

  return (
    <section
      id="methodology"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="blob-bg w-[600px] h-[600px] bg-leaf/8 -top-40 -right-60" />
      <div className="blob-bg w-[500px] h-[500px] bg-sunflower/10 bottom-0 -left-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-leaf/10 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-leaf" />
            <span className="text-sm font-medium text-leaf">{t.methodology.badge}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-seed mb-6 leading-tight">
            {t.methodology.title} <span className="text-gradient-hero">{t.methodology.highlight}</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t.methodology.description}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Our Approach */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="bg-gradient-to-br from-sunflower-50 via-white to-leaf-50 rounded-3xl p-8 lg:p-10 h-full border border-white/60 shadow-soft">
              <h3 className="font-serif text-2xl font-semibold text-seed mb-8">
                {t.methodology.approach.title}
              </h3>
              
              <div className="space-y-5 mb-10">
                {t.methodology.approach.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sunflower to-sunflower-dark flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform shadow-sunflower">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-seed/80 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-5 text-center shadow-soft hover:shadow-elevated transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sunflower to-sunflower-dark flex items-center justify-center mx-auto mb-3 shadow-sunflower">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-semibold text-seed text-sm">{t.methodology.approach.flexible}</p>
                </div>
                <div className="bg-white rounded-2xl p-5 text-center shadow-soft hover:shadow-elevated transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-leaf to-leaf-dark flex items-center justify-center mx-auto mb-3 shadow-leaf">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-semibold text-seed text-sm">{t.methodology.approach.individual}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Services */}
          <div
            className={`space-y-4 transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <h3 className="font-serif text-2xl font-semibold text-seed mb-8">
              {t.methodology.services.title}
            </h3>
            
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group flex items-start gap-5 p-6 bg-white rounded-2xl shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-sunflower/20"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-seed mb-2 text-lg group-hover:text-sunflower-700 transition-colors">{service.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-16 text-center transition-all duration-1000 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-6 bg-gradient-to-r from-sunflower/15 to-leaf/15 rounded-3xl p-8 border border-white/60">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sunflower to-sunflower-dark flex items-center justify-center shadow-sunflower">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-seed text-lg">{t.methodology.cta.title}</p>
              <p className="text-muted-foreground">{t.methodology.cta.subtitle}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
