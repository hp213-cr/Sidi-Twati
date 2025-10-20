import { useTranslation } from 'react-i18next';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { MapPin, Tent, Trophy } from 'lucide-react';

const Projects = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const projects = [
    {
      icon: MapPin,
      title: t('trips'),
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Tent,
      title: t('camps'),
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: Trophy,
      title: t('competitions'),
      color: 'text-primary-glow',
      bgColor: 'bg-primary-glow/10',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background pattern-bg">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className={`text-center mb-16 ${isRtl ? 'font-arabic' : ''}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            {t('projectsTitle')}
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('projectsDescription')}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl bg-card border border-border shadow-soft hover-lift hover-glow transition-all duration-300 p-8">
                  <div className={`w-16 h-16 rounded-full ${project.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`h-8 w-8 ${project.color}`} />
                  </div>
                  <h3 className={`text-xl font-bold text-primary ${isRtl ? 'font-arabic' : ''}`}>
                    {project.title}
                  </h3>
                  
                  {/* Decorative element */}
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-gold opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity"></div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
