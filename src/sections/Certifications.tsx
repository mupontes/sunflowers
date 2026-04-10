import { useEffect, useRef, useState } from 'react';
import { Award, Shield, Star } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Certifications() {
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

  const certifications = [
    {
      name: t.certifications.items.cpe.name,
      fullName: t.certifications.items.cpe.fullName,
      description: t.certifications.items.cpe.description,
      color: 'from-rose-500 to-rose-600',
      bgColor: 'bg-rose-50',
      textColor: 'text-rose-700',
    },
    {
      name: t.certifications.items.arels.name,
      fullName: t.certifications.items.arels.fullName,
      description: t.certifications.items.arels.description,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
    },
    {
      name: t.certifications.items.trinity.name,
      fullName: t.certifications.items.trinity.fullName,
      description: t.certifications.items.trinity.description,
      color: 'from-violet-500 to-violet-600',
      bgColor: 'bg-violet-50',
      textColor: 'text-violet-700',
    },
    {
      name: t.certifications.items.elsa.name,
      fullName: t.certifications.items.elsa.fullName,
      description: t.certifications.items.elsa.description,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-700',
    },
    {
      name: t.certifications.items.toeic.name,
      fullName: t.certifications.items.toeic.fullName,
      description: t.certifications.items.toeic.description,
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-700',
    },
    {
      name: t.certifications.items.cna.name,
      fullName: t.certifications.items.cna.fullName,
      description: t.certifications.items.cna.description,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700',
    },
  ];

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-gradient-to-b from-sunflower-50/50 to-white relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="blob-bg w-[600px] h-[600px] bg-sunflower/10 top-1/4 -left-60" />
      <div className="blob-bg w-[500px] h-[500px] bg-leaf/8 bottom-1/4 -right-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-sunflower/15 rounded-full mb-6">
            <Shield className="w-4 h-4 text-sunflower-700" />
            <span className="text-sm font-medium text-sunflower-700">{t.certifications.badge}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-seed mb-6 leading-tight">
            {t.certifications.title} <span className="text-gradient-hero">{t.certifications.highlight}</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t.certifications.description}
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={cert.name}
              className={`group relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`relative p-7 rounded-3xl ${cert.bgColor} hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 h-full overflow-hidden border border-white/60`}>
                {/* Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${cert.color} text-white text-xs font-bold`}>
                    <Award className="w-3 h-3" />
                    {cert.name}
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Star className="w-4 h-4 text-sunflower fill-sunflower" />
                  </div>
                </div>

                {/* Content */}
                <h3 className={`font-serif text-xl font-semibold ${cert.textColor} mb-2`}>
                  {cert.fullName}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {cert.description}
                </p>

                {/* Decorative Corner */}
                <div className={`absolute -bottom-6 -right-6 w-28 h-28 rounded-full bg-gradient-to-br ${cert.color} opacity-10 group-hover:scale-150 transition-transform duration-700`} />
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div
          className={`mt-16 text-center transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-8 bg-white/90 backdrop-blur-sm rounded-3xl shadow-elevated p-8 border border-white/60">
            <div className="flex -space-x-4">
              {certifications.slice(0, 5).map((cert, index) => (
                <div
                  key={cert.name}
                  className={`w-14 h-14 rounded-full bg-gradient-to-br ${cert.color} flex items-center justify-center text-white text-xs font-bold border-3 border-white shadow-lg`}
                  style={{ zIndex: 5 - index }}
                >
                  {cert.name.slice(0, 2)}
                </div>
              ))}
            </div>
            <div className="text-left">
              <p className="font-serif text-2xl font-bold text-seed">+6 {t.certifications.badge}</p>
              <p className="text-muted-foreground">{t.certifications.trustBadge}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
