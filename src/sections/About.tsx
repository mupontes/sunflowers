import { useEffect, useRef, useState } from 'react';
import { Users, MessageCircle, TrendingUp, Award, Quote } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function About() {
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

  const features = [
    {
      icon: Users,
      title: t.about.features.diverse.title,
      description: t.about.features.diverse.description,
      color: 'from-sunflower/30 to-sunflower/10',
      iconColor: 'text-sunflower-700',
    },
    {
      icon: MessageCircle,
      title: t.about.features.methodology.title,
      description: t.about.features.methodology.description,
      color: 'from-leaf/30 to-leaf/10',
      iconColor: 'text-leaf',
    },
    {
      icon: TrendingUp,
      title: t.about.features.results.title,
      description: t.about.features.results.description,
      color: 'from-seed/30 to-seed/10',
      iconColor: 'text-seed',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="blob-bg w-[500px] h-[500px] bg-sunflower/10 -top-40 -right-40" />
      <div className="blob-bg w-[400px] h-[400px] bg-leaf/8 bottom-0 -left-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Content - Image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'
            }`}
          >
            <div className="relative">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 bg-gradient-to-br from-sunflower via-sunflower-light to-leaf rounded-[2.5rem] opacity-30 blur-xl" />
              
              {/* Main Image Container */}
              <div className="relative rounded-[2rem] overflow-hidden shadow-elevated">
                <img 
                  src="/prof-ana.jpg" 
                  alt="Teacher Ana - Sunflowers English School"
                  className="w-full aspect-[4/5] object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-seed/20 via-transparent to-transparent" />
              </div>

              {/* Experience Badge */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-elevated p-6 border border-white/60">
                <div className="text-center">
                  <p className="font-serif text-5xl font-bold text-gradient-hero">40</p>
                  <p className="text-sm font-medium text-muted-foreground">{t.about.experience}</p>
                </div>
              </div>

              {/* Quote Card */}
              <div className="absolute -top-4 -left-4 bg-white/95 backdrop-blur-sm rounded-2xl shadow-elevated p-4 border border-white/60 max-w-[200px]">
                <Quote className="w-6 h-6 text-sunflower mb-2" />
                <p className="text-sm text-seed/80 italic">
                  "{t.about.quote}"
                </p>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-1/2 -right-8 w-16 h-16 bg-sunflower/30 rounded-full blur-sm" />
            </div>
          </div>

          {/* Right Content - Text */}
          <div
            className={`space-y-8 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'
            }`}
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-leaf/10 rounded-full mb-6">
                <Award className="w-4 h-4 text-leaf" />
                <span className="text-sm font-medium text-leaf">{t.about.badge}</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-seed mb-6 leading-tight">
                {t.about.title} <span className="text-gradient-hero">{t.about.highlight}</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {t.about.description1}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.about.description2}
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid gap-4">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`group flex items-start gap-5 p-5 rounded-2xl bg-gradient-to-r ${feature.color} hover:shadow-soft transition-all duration-300 hover:-translate-y-1`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className={`w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <feature.icon className={`w-5 h-5 ${feature.iconColor}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-seed mb-1 text-lg">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
