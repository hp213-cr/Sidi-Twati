import { useTranslation } from 'react-i18next';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { BookOpen, School, Baby } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const MainSections = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const sections = [
    {
      icon: BookOpen,
      title: t('quranSection'),
      description: t('quranDesc'),
      gradient: 'from-primary to-primary-glow',
    },
    {
      icon: School,
      title: t('shariahSection'),
      description: t('shariahDesc'),
      gradient: 'from-accent to-secondary',
    },
    {
      icon: Baby,
      title: t('preschoolSection'),
      description: t('preschoolDesc'),
      gradient: 'from-primary-glow to-accent',
    },
  ];

  return (
    <section id="sections" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className={`text-center mb-16 ${isRtl ? 'font-arabic' : ''}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            {t('sectionsTitle')}
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              >
                <Card className="group hover-lift hover-glow border-2 border-border hover:border-primary transition-all duration-300 h-full">
                  <CardContent className="p-8 text-center">
                    <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br ${section.gradient} flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    <h3 className={`text-2xl font-bold text-primary mb-4 ${isRtl ? 'font-arabic' : ''}`}>
                      {section.title}
                    </h3>
                    <p className={`text-muted-foreground leading-relaxed ${isRtl ? 'font-arabic' : ''}`}>
                      {section.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MainSections;
