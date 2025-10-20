import { useTranslation } from 'react-i18next';
import { ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: '📘', label: 'Facebook', url: '#' },
    { icon: '📸', label: 'Instagram', url: '#' },
    { icon: '▶️', label: 'YouTube', url: '#' },
  ];

  return (
    <footer className="relative bg-primary text-primary-foreground py-12 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-bg opacity-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-8">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-2xl"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className={`text-center text-primary-foreground/90 mb-6 ${isRtl ? 'font-arabic' : ''}`}>
          {t('copyright')}
        </p>

        {/* Scroll to Top Button */}
        <div className="flex justify-center">
          <Button
            onClick={scrollToTop}
            variant="outline"
            size="sm"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20 gap-2"
          >
            <span className={isRtl ? 'font-arabic' : ''}>{t('scrollToTop')}</span>
            <ArrowUp className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute top-0 right-0 w-40 h-40 bg-accent/10 rounded-full blur-3xl"></div>
    </footer>
  );
};

export default Footer;
