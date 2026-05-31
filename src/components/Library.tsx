import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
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

  // 🔥 SAFE TRANSLATION WRAPPER (anti bug)
  const safeT = (key: string) => {
    const translated = t(key);
    return translated && translated !== key ? translated : key;
  };

  const libraryData = [
    {
      id: 'year1',
      key: 'firstYear',
      sem1: {
        titleKey: 'semester1',
        subjects: [
          { key: 'hadith', link: 'https://drive.google.com/drive/folders/17nyMSrLFiUCqk5aq8AMNFgaw5x_CWkHl?usp=sharing' },
          { key: 'quran', link: 'https://drive.google.com/drive/folders/1jlayeJ_ObCMu07xXhbs775yCgXhDe6FI?usp=sharing' },
          { key: 'fiqh', link: 'https://drive.google.com/drive/folders/156NHN5ggNbc1plWuAy6PZe3baH6IPtMG?usp=sharing' },
        ],
      },
      sem2: {
        titleKey: 'semester2',
        subjects: [
          { key: 'seerah', link: 'https://drive.google.com/drive/folders/1IIshorxzcem7xJW1_euH0Ggy13ugSDX1?usp=sharing' },
          { key: 'aqeedah', link: 'https://drive.google.com/drive/folders/1KvxJpdA6x1uWSmC4R8fyRMEwu_OpAw0O?usp=sharing' },
          { key: 'arabic', link: 'https://drive.google.com/drive/folders/1GCsBba3p9M9pwpQczZ9ykdQBew2cySw4?usp=sharing' },
        ],
      },
    },
    {
      id: 'year2',
      key: 'secondYear',
      sem1: {
        titleKey: 'semester1',
        subjects: [
          { key: 'cultureGeneral', link: 'https://drive.google.com/drive/folders/1niAggCaZPNmjYHzyMuFLx4LYF7qBV_Lq?usp=sharing' },
          { key: 'inheritance', link: 'https://drive.google.com/drive/folders/16YT6MndflOszNJM-5VjBFifxVxcLrFKf?usp=sharing' },
          { key: 'financialFiqh', link: 'https://drive.google.com/drive/folders/1kHUMctVGw5zeDCVcGBricWIMFdkmyWoy?usp=sharing' },
        ],
      },
      sem2: {
        titleKey: 'semester2',
        subjects: [
          { key: 'usulFiqh', link: 'https://drive.google.com/drive/folders/1v5qDxFjLntZ4Wi3EVVdGbuxFiwC-QuMM?usp=sharing' },
          { key: 'tafsir', link: 'https://drive.google.com/drive/folders/1bTQQkBm9YE_-iiF2XJF9vsDxm76fgZ2n?usp=sharing' },
          { key: 'familyFiqh', link: 'https://drive.google.com/drive/folders/1zOmUczIjYXx5nNody0RwwLTTWvT_d1t9?usp=sharing' },
        ],
      },
    },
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
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            {safeT('libraryTitle')}
          </h2>

          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full mb-6"></div>

          <h3 className="text-2xl font-semibold text-foreground mb-4">
            {safeT('libraryWelcome')}
          </h3>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {safeT('libraryDescription')}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {libraryData.map((year, yearIndex) => (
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
                      <CardTitle className={`text-2xl text-primary ${isRtl ? 'font-arabic' : ''}`}>
                        {safeT(year.key)}
                      </CardTitle>
                    </CardHeader>
                  </CollapsibleTrigger>

                  <CollapsibleContent>
                    <CardContent className="space-y-4 pt-4">

                      {/* SEM 1 */}
                      <Collapsible
                        open={openSemesters[`${year.id}-sem1`]}
                        onOpenChange={() => toggleSemester(`${year.id}-sem1`)}
                      >
                        <CollapsibleTrigger asChild>
                          <div className="p-4 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                            <h4 className={`text-lg font-semibold text-foreground ${isRtl ? 'font-arabic' : ''}`}>
                              {safeT(year.sem1.titleKey)}
                            </h4>
                          </div>
                        </CollapsibleTrigger>

                        <CollapsibleContent>
                          <div className="grid sm:grid-cols-2 gap-3 mt-4 pl-4">
                            {year.sem1.subjects.map((subject) => (
                              <Button
                                key={subject.key}
                                variant="outline"
                                className="justify-between h-auto py-3 px-4 hover-glow"
                                onClick={() => window.open(subject.link, '_blank')}
                              >
                                <span className={isRtl ? 'font-arabic' : ''}>
                                  {safeT(subject.key)}
                                </span>
                              </Button>
                            ))}
                          </div>
                        </CollapsibleContent>
                      </Collapsible>

                      {/* SEM 2 */}
                      <Collapsible
                        open={openSemesters[`${year.id}-sem2`]}
                        onOpenChange={() => toggleSemester(`${year.id}-sem2`)}
                      >
                        <CollapsibleTrigger asChild>
                          <div className="p-4 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                            <h4 className={`text-lg font-semibold text-foreground ${isRtl ? 'font-arabic' : ''}`}>
                              {safeT(year.sem2.titleKey)}
                            </h4>
                          </div>
                        </CollapsibleTrigger>

                        <CollapsibleContent>
                          <div className="grid sm:grid-cols-2 gap-3 mt-4 pl-4">
                            {year.sem2.subjects.map((subject) => (
                              <Button
                                key={subject.key}
                                variant="outline"
                                className="justify-between h-auto py-3 px-4 hover-glow"
                                onClick={() => window.open(subject.link, '_blank')}
                              >
                                <span className={isRtl ? 'font-arabic' : ''}>
                                  {safeT(subject.key)}
                                </span>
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