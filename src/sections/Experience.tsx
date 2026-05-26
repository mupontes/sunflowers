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
      </div>
    </section>
  );
}