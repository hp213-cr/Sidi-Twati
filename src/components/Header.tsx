import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const currentLang = i18n.language;

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const navLinks = [
    { key: 'home', id: 'hero' },
    { key: 'about', id: 'about' },
    { key: 'sections', id: 'sections' },
    { key: 'projects', id: 'projects' },
    { key: 'news', id: 'news' },
    { key: 'library', id: 'library' },
    { key: 'contact', id: 'contact' },
  ];

  const loginTypes = [
    { key: 'admin', icon: '👔' },
    { key: 'teacher', icon: '👨‍🏫' },
    { key: 'student', icon: '📚' },
    { key: 'parent', icon: '👪' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="text-primary text-3xl">🕌</div>
            <div className={`${currentLang === 'ar' ? 'font-arabic' : ''}`}>
              <h1 className="text-lg md:text-xl font-bold text-primary leading-tight">
                {currentLang === 'ar' ? 'معهد سيدي تواتي' : 'Institut Sidi Touati'}
              </h1>
              <p className="text-xs text-muted-foreground">
                {currentLang === 'ar' ? 'تعليم القرآن والعلوم الشرعية' : 'Enseignement Coranique'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => scrollToSection(link.id)}
                className={`text-sm font-medium text-foreground hover:text-primary transition-colors ${
                  currentLang === 'ar' ? 'font-arabic' : ''
                }`}
              >
                {t(link.key)}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline">{currentLang.toUpperCase()}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-card">
                <DropdownMenuItem onClick={() => changeLanguage('ar')}>
                  <span className="font-arabic">العربية</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => changeLanguage('fr')}>
                  Français
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => changeLanguage('en')}>
                  English
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Login Dropdown */}
            <DropdownMenu open={isLoginOpen} onOpenChange={setIsLoginOpen}>
              <DropdownMenuTrigger asChild>
                <Button className="bg-gradient-primary gap-2">
                  <span className={currentLang === 'ar' ? 'font-arabic' : ''}>{t('login')}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-card">
                {loginTypes.map((type) => (
                  <DropdownMenuItem
                    key={type.key}
                    className="cursor-pointer"
                    onClick={() => {
                      // Handle login type selection
                      console.log(`Login as ${type.key}`);
                    }}
                  >
                    <span className="mr-2">{type.icon}</span>
                    <span className={currentLang === 'ar' ? 'font-arabic' : ''}>
                      {t(type.key)}
                    </span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Button */}
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.key}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-left px-4 py-2 text-sm font-medium text-foreground hover:bg-accent rounded-md transition-colors ${
                    currentLang === 'ar' ? 'font-arabic text-right' : ''
                  }`}
                >
                  {t(link.key)}
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
