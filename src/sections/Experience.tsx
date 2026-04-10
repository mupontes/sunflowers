import { useEffect, useRef, useState } from 'react';
import { Building2, Globe, FileText, Briefcase, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Experience() {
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

  const experiences = [
    {
      icon: Building2,
      title: t.experience.items.schools.title,
      description: t.experience.items.schools.description,
      color: 'from-sunflower/30 to-sunflower/10',
      iconColor: 'text-sunflower-700',
      stats: t.experience.items.schools.stats,
    },
    {
      icon: Globe,
      title: t.experience.items.events.title,
      description: t.experience.items.events.description,
      color: 'from-leaf/30 to-leaf/10',
      iconColor: 'text-leaf',
      stats: t.experience.items.events.stats,
    },
    {
      icon: FileText,
      title: t.experience.items.translation.title,
      description: t.experience.items.translation.description,
      color: 'from-seed/30 to-seed/10',
      iconColor: 'text-seed',
      stats: t.experience.items.translation.stats,
    },
    {
      icon: Briefcase,
      title: t.experience.items.specialized.title,
      description: t.experience.items.specialized.description,
      color: 'from-amber-200/50 to-amber-100/50',
      iconColor: 'text-amber-700',
      stats: t.experience.items.specialized.stats,
    },
  ];

  const stats = [
    { number: '40', label: t.experience.stats.years },
    { number: '1000+', label: t.experience.stats.students },
    { number: '6+', label: t.experience.stats.certifications },
    { number: '100%', label: t.experience.stats.dedicated },
  ];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-gradient-to-b from-white to-sunflower-50/50 relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="blob-bg w-[600px] h-[600px] bg-sunflower/10 top-0 -left-60" />
      <div className="blob-bg w-[500px] h-[500px] bg-leaf/8 bottom-0 -right-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-sunflower/15 rounded-full mb-6">
            <Briefcase className="w-4 h-4 text-sunflower-700" />
            <span className="text-sm font-medium text-sunflower-700">{t.experience.badge}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-seed mb-6 leading-tight">
            {t.experience.title} <span className="text-gradient-hero">{t.experience.highlight}</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t.experience.description}
          </p>
        </div>

        {/* Experience Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {experiences.map((exp, index) => (
            <div
              key={exp.title}
              className={`group relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className={`relative p-8 rounded-3xl bg-gradient-to-br ${exp.color} hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 h-full border border-white/60`}>
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-white shadow-soft flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <exp.icon className={`w-6 h-6 ${exp.iconColor}`} />
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground bg-white/70 px-3 py-1 rounded-full">
                    {exp.stats}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-serif text-2xl font-semibold text-seed mb-3">
                  {exp.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-sunflower/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div
          className={`mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft border border-white/60 hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <p className="font-serif text-4xl lg:text-5xl font-bold text-gradient-hero mb-2">
                {stat.number}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
