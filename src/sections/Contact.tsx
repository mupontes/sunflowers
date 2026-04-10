import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t, language } = useLanguage();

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success(t.contact.form.success, {
      description: t.contact.form.successDescription,
    });
    
    setFormData({ name: '', email: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      label: t.contact.info.title,
      value: 'contato@sunflowersrp.com.br',
      href: 'mailto:contato@sunflowersrp.com.br',
      color: 'from-sunflower to-sunflower-dark',
    },
    {
      icon: Phone,
      label: 'WhatsApp',
      value: '+55 16 98219-3634',
      href: 'https://wa.me/5516982193634',
      color: 'from-leaf to-leaf-dark',
    },
    {
      icon: MapPin,
      label: language === 'pt-BR' ? 'Localização' : 'Location',
      value: 'Ribeirão Preto, SP',
      href: '#',
      color: 'from-seed to-seed-dark',
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="blob-bg w-[700px] h-[700px] bg-sunflower/8 top-0 left-1/2 -translate-x-1/2" />
      <div className="blob-bg w-[500px] h-[500px] bg-leaf/8 bottom-0 -right-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-leaf/10 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-leaf" />
            <span className="text-sm font-medium text-leaf">{t.contact.badge}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-seed mb-6 leading-tight">
            {t.contact.title} <span className="text-gradient-hero">{t.contact.highlight}</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t.contact.description}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left - Contact Info */}
          <div
            className={`lg:col-span-2 space-y-6 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="bg-gradient-to-br from-sunflower-50 via-white to-leaf-50 rounded-3xl p-8 border border-white/60 shadow-soft">
              <h3 className="font-serif text-xl font-semibold text-seed mb-8">
                {t.contact.info.title}
              </h3>
              
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 group"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <p className="font-medium text-seed group-hover:text-sunflower-700 transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick CTA */}
            <a
              href="https://wa.me/5516982193634"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 p-6 bg-gradient-to-r from-leaf to-leaf-dark rounded-2xl text-white hover:shadow-leaf transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-lg">{t.contact.whatsapp.title}</p>
                <p className="text-sm text-white/80">{t.contact.whatsapp.subtitle}</p>
              </div>
            </a>
          </div>

          {/* Right - Contact Form */}
          <div
            className={`lg:col-span-3 transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-elevated p-8 lg:p-10 border border-sunflower-100">
              <h3 className="font-serif text-xl font-semibold text-seed mb-8">
                {t.contact.form.title}
              </h3>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-seed mb-2">
                    {t.contact.form.name}
                  </label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.contact.form.namePlaceholder}
                    required
                    className="h-13 rounded-xl border-sunflower-200 focus:border-sunflower focus:ring-sunflower/20 bg-sunflower-50/30"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-seed mb-2">
                    {t.contact.form.email}
                  </label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.contact.form.emailPlaceholder}
                    required
                    className="h-13 rounded-xl border-sunflower-200 focus:border-sunflower focus:ring-sunflower/20 bg-sunflower-50/30"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-seed mb-2">
                  {t.contact.form.phone}
                </label>
                <Input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t.contact.form.phonePlaceholder}
                  className="h-13 rounded-xl border-sunflower-200 focus:border-sunflower focus:ring-sunflower/20 bg-sunflower-50/30"
                />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-seed mb-2">
                  {t.contact.form.message}
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.contact.form.messagePlaceholder}
                  required
                  rows={5}
                  className="rounded-xl border-sunflower-200 focus:border-sunflower focus:ring-sunflower/20 resize-none bg-sunflower-50/30"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 bg-gradient-to-r from-sunflower to-sunflower-dark hover:from-sunflower-dark hover:to-sunflower text-seed font-semibold text-lg rounded-xl shadow-sunflower hover:shadow-glow transition-all duration-300"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-seed/30 border-t-seed rounded-full animate-spin" />
                    {t.contact.form.sending}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-5 h-5" />
                    {t.contact.form.submit}
                  </span>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
