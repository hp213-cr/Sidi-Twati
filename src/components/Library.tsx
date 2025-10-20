import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FolderOpen, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

const Library = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [openYears, setOpenYears] = useState<{ [key: string]: boolean }>({});
  const [openSemesters, setOpenSemesters] = useState<{ [key: string]: boolean }>({});

  const toggleYear = (year: string) => {
    setOpenYears((prev) => ({ ...prev, [year]: !prev[year] }));
  };

  const toggleSemester = (semester: string) => {
    setOpenSemesters((prev) => ({ ...prev, [semester]: !prev[semester] }));
  };

  const subjects = [
    { key: 'fiqh', icon: '📖' },
    { key: 'quran', icon: '📿' },
    { key: 'arabic', icon: '✍️' },
    { key: 'aqeedah', icon: '☪️' },
    { key: 'seerah', icon: '🕌' },
    { key: 'hadith', icon: '📚' },
  ];

  const years = [
    { key: 'firstYear', id: 'year1' },
    { key: 'secondYear', id: 'year2' },
  ];

  return (
    <section id="library" className="py-20 bg-background pattern-bg">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className={`text-center mb-16 ${isRtl ? 'font-arabic' : ''}`}
        >
          <div className="flex justify-center mb-6">
            <div className="text-6xl">📚</div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            {t('libraryTitle')}
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full mb-6"></div>
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            {t('libraryWelcome')}
          </h3>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t('libraryDescription')}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {years.map((year, yearIndex) => (
            <motion.div
              key={year.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + yearIndex * 0.1 }}
            >
              <Card className="border-2 border-border hover:border-primary transition-colors">
                <Collapsible
                  open={openYears[year.id]}
                  onOpenChange={() => toggleYear(year.id)}
                >
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center shadow-gold">
                            <FolderOpen className="h-6 w-6 text-white" />
                          </div>
                          <CardTitle className={`text-2xl text-primary ${isRtl ? 'font-arabic' : ''}`}>
                            {t(year.key)}
                          </CardTitle>
                        </div>
                        {openYears[year.id] ? (
                          <ChevronUp className="h-6 w-6 text-primary" />
                        ) : (
                          <ChevronDown className="h-6 w-6 text-primary" />
                        )}
                      </div>
                    </CardHeader>
                  </CollapsibleTrigger>

                  <CollapsibleContent>
                    <CardContent className="space-y-4 pt-4">
                      {/* Semester 1 */}
                      <Collapsible
                        open={openSemesters[`${year.id}-sem1`]}
                        onOpenChange={() => toggleSemester(`${year.id}-sem1`)}
                      >
                        <CollapsibleTrigger asChild>
                          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                            <h4 className={`text-lg font-semibold text-foreground ${isRtl ? 'font-arabic' : ''}`}>
                              {t('semester1')}
                            </h4>
                            {openSemesters[`${year.id}-sem1`] ? (
                              <ChevronUp className="h-5 w-5" />
                            ) : (
                              <ChevronDown className="h-5 w-5" />
                            )}
                          </div>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <div className="grid sm:grid-cols-2 gap-3 mt-4 pl-4">
                            {subjects.map((subject) => (
                              <Button
                                key={subject.key}
                                variant="outline"
                                className="justify-between h-auto py-3 px-4 hover-glow"
                                onClick={() => window.open('#', '_blank')}
                              >
                                <div className="flex items-center gap-3">
                                  <span className="text-xl">{subject.icon}</span>
                                  <span className={isRtl ? 'font-arabic' : ''}>{t(subject.key)}</span>
                                </div>
                                <ExternalLink className="h-4 w-4" />
                              </Button>
                            ))}
                          </div>
                        </CollapsibleContent>
                      </Collapsible>

                      {/* Semester 2 */}
                      <Collapsible
                        open={openSemesters[`${year.id}-sem2`]}
                        onOpenChange={() => toggleSemester(`${year.id}-sem2`)}
                      >
                        <CollapsibleTrigger asChild>
                          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                            <h4 className={`text-lg font-semibold text-foreground ${isRtl ? 'font-arabic' : ''}`}>
                              {t('semester2')}
                            </h4>
                            {openSemesters[`${year.id}-sem2`] ? (
                              <ChevronUp className="h-5 w-5" />
                            ) : (
                              <ChevronDown className="h-5 w-5" />
                            )}
                          </div>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <div className="grid sm:grid-cols-2 gap-3 mt-4 pl-4">
                            {subjects.map((subject) => (
                              <Button
                                key={subject.key}
                                variant="outline"
                                className="justify-between h-auto py-3 px-4 hover-glow"
                                onClick={() => window.open('#', '_blank')}
                              >
                                <div className="flex items-center gap-3">
                                  <span className="text-xl">{subject.icon}</span>
                                  <span className={isRtl ? 'font-arabic' : ''}>{t(subject.key)}</span>
                                </div>
                                <ExternalLink className="h-4 w-4" />
                              </Button>
                            ))}
                          </div>
                        </CollapsibleContent>
                      </Collapsible>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Library;
