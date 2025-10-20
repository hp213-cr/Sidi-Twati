import { useTranslation } from 'react-i18next';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Calendar, Award, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const News = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const news = [
    {
      icon: Users,
      title: t('enrollment'),
      description: t('enrollmentDesc'),
      date: '15 سبتمبر 2025',
      badge: isRtl ? 'جديد' : 'Nouveau',
      badgeColor: 'bg-primary',
    },
    {
      icon: Award,
      title: t('competition'),
      description: t('competitionDesc'),
      date: '1 أكتوبر 2025',
      badge: isRtl ? 'قريباً' : 'Bientôt',
      badgeColor: 'bg-accent',
    },
    {
      icon: Calendar,
      title: t('event'),
      description: t('eventDesc'),
      date: '20 نوفمبر 2025',
      badge: isRtl ? 'مخطط' : 'Planifié',
      badgeColor: 'bg-primary-glow',
    },
  ];

  return (
    <section id="news" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className={`text-center mb-16 ${isRtl ? 'font-arabic' : ''}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            {t('newsTitle')}
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground">
            {t('newsDescription')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {news.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              >
                <Card className="h-full hover-lift hover-glow border-2 border-border hover:border-primary transition-all duration-300 overflow-hidden">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center shadow-gold">
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <Badge className={`${item.badgeColor} text-white font-arabic`}>
                        {item.badge}
                      </Badge>
                    </div>
                    <CardTitle className={`text-xl text-primary ${isRtl ? 'font-arabic' : ''}`}>
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className={`text-muted-foreground mb-4 ${isRtl ? 'font-arabic' : ''}`}>
                      {item.description}
                    </p>
                    <p className="text-sm text-primary font-arabic">{item.date}</p>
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

export default News;
