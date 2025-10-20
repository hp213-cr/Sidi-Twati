import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import MainSections from '@/components/MainSections';
import Projects from '@/components/Projects';
import News from '@/components/News';
import Library from '@/components/Library';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Set initial language and direction
    document.documentElement.setAttribute('dir', i18n.language === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', i18n.language);
  }, [i18n.language]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <MainSections />
        <Projects />
        <News />
        <Library />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
