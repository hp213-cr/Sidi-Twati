import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ar: {
    translation: {
      // Navigation
      home: 'الرئيسية',
      about: 'التعريف بالمؤسسة',
      sections: 'الأقسام الرئيسية',
      projects: 'المشاريع البيداغوجية',
      news: 'آخر المستجدات',
      library: 'المكتبة الافتراضية',
      contact: 'تواصلوا معنا',
      login: 'تسجيل الدخول',

      // Login Types
      admin: 'عضو إداري',
      teacher: 'أستاذ',
      student: 'طالب',
      parent: 'ولي',

      // Hero
      heroTitle: 'جمعية إحياء معهد سيدي تواتي',
      heroSubtitle: 'لتعليم القرآن الكريم والقراءات والعلوم الشرعية',
      heroDescription: 'نشر العلم القرآني والعلوم الإسلامية وتدريب الطلاب على الحفظ والتلاوة والمعرفة الشرعية',
      learnMore: 'اعرف المزيد',

      // About
      aboutTitle: 'التعريف بالمؤسسة',
      aboutDescription: 'معهد سيدي تواتي هو مؤسسة تعليمية إسلامية متخصصة في تعليم القرآن الكريم والقراءات والعلوم الشرعية. نسعى لإعداد جيل متمكن من حفظ كتاب الله وفهم أحكام الدين.',
      aboutMission: 'رسالتنا هي نشر العلم النافع وتربية النشء على القيم الإسلامية الأصيلة من خلال برامج تعليمية متميزة تجمع بين الأصالة والمعاصرة.',

      // Main Sections
      sectionsTitle: 'الأقسام الرئيسية',
      quranSection: 'القرآن الكريم',
      quranDesc: 'تحفيظ القرآن الكريم وتعليم أحكام التجويد والقراءات',
      shariahSection: 'علوم الشريعة',
      shariahDesc: 'تدريس الفقه والحديث والعقيدة واللغة العربية',
      preschoolSection: 'الحضانة',
      preschoolDesc: 'تعليم الأطفال القرآن والقيم الإسلامية منذ الصغر',

      // Projects
      projectsTitle: 'المشاريع البيداغوجية',
      projectsDescription: 'نقدم برامج وأنشطة متنوعة لإثراء تجربة الطلاب التعليمية',
      trips: 'رحلات تعليمية',
      camps: 'مخيمات صيفية',
      competitions: 'مسابقات قرآنية',

      // News
      newsTitle: 'آخر المستجدات',
      newsDescription: 'تابعوا أحدث الأخبار والفعاليات',
      enrollment: 'فتح باب التسجيل',
      enrollmentDesc: 'بدأ التسجيل للعام الدراسي الجديد',
      competition: 'مسابقة التلاوة',
      competitionDesc: 'مسابقة القرآن الكريم السنوية',
      event: 'حفل التكريم',
      eventDesc: 'تكريم حفظة القرآن الكريم المتفوقين',

      // Library
      libraryTitle: 'المكتبة الافتراضية',
      libraryWelcome: 'مرحبًا بكم في المكتبة الافتراضية لطلبة علوم الشريعة',
      libraryDescription: 'توفر المكتبة الافتراضية للطلاب إمكانية الوصول إلى المواد الدراسية المصنفة حسب السنة والفصل الدراسي',
      firstYear: 'السنة الأولى',
      secondYear: 'السنة الثانية',
      semester1: 'الفصل الأول',
      semester2: 'الفصل الثاني',

      // Subjects (YEAR 1)
      fiqh: 'الفقه',
      quran: 'القرآن الكريم',
      arabic: 'اللغة العربية',
      aqeedah: 'العقيدة',
      seerah: 'السيرة النبوية',
      hadith: 'الحديث',

      // Subjects (YEAR 2 - FIXED MISSING KEYS)
      cultureGeneral: 'الثقافة العامة',
      inheritance: 'المواريث',
      financialFiqh: 'فقه المعاملات المالية',
      usulFiqh: 'أصول الفقه',
      tafsir: 'التفسير',
      familyFiqh: 'فقه الأسرة',

      openFolder: 'فتح المجلد',

      // Contact
      contactTitle: 'تواصلوا معنا',
      contactDescription: 'نسعد بتواصلكم معنا',
      phone: 'الهاتف',
      email: 'البريد الإلكتروني',
      ccp: 'الحساب البريدي CCP',
      branches: 'الفروع',
      branch1: 'فرع إيديمكو',
      branch2: 'فرع أغيل البرج',
      branch3: 'فرع رتاج مول',

      // Contact Form
      name: 'الاسم',
      yourEmail: 'بريدك الإلكتروني',
      message: 'الرسالة',
      send: 'إرسال',
      messageSent: 'تم إرسال رسالتك بنجاح',

      // Footer
      copyright: '© 2025 جمعية إحياء معهد سيدي تواتي - جميع الحقوق محفوظة',
      scrollToTop: 'العودة للأعلى',
    },
  },

  fr: {
    translation: {
      home: 'Accueil',
      about: 'À Propos',
      sections: 'Sections Principales',
      projects: 'Projets Pédagogiques',
      news: 'Actualités',
      library: 'Bibliothèque Virtuelle',
      contact: 'Contact',
      login: 'Connexion',

      admin: 'Membre Administratif',
      teacher: 'Enseignant',
      student: 'Étudiant',
      parent: 'Parent',

      heroTitle: 'Association Ihyae Institut Sidi Touati',
      heroSubtitle: "Pour l'Enseignement du Coran et des Sciences Islamiques",
      heroDescription: "Diffuser les sciences islamiques et coraniques",
      learnMore: 'En Savoir Plus',

      aboutTitle: 'À Propos de l’Institut',
      aboutDescription: 'Institut islamique d’enseignement du Coran',
      aboutMission: 'Former une génération vertueuse',

      sectionsTitle: 'Sections Principales',

      quranSection: 'Coran',
      quranDesc: 'Apprentissage du Coran',
      shariahSection: 'Sciences Islamiques',
      shariahDesc: 'Fiqh, Hadith, Aqeedah',
      preschoolSection: 'Préscolaire',
      preschoolDesc: 'Éducation islamique',

      projectsTitle: 'Projets',
      projectsDescription: '',
      trips: 'Sorties',
      camps: 'Camps',
      competitions: 'Concours',

      newsTitle: 'Actualités',
      newsDescription: '',
      enrollment: 'Inscriptions',
      enrollmentDesc: '',
      competition: 'Concours',
      competitionDesc: '',
      event: 'Événement',
      eventDesc: '',

      libraryTitle: 'Bibliothèque',
      libraryWelcome: 'Bienvenue',
      libraryDescription: 'Accès aux cours',
      firstYear: 'Première Année',
      secondYear: 'Deuxième Année',
      semester1: 'Semestre 1',
      semester2: 'Semestre 2',

      fiqh: 'Fiqh',
      quran: 'Coran',
      arabic: 'Arabe',
      aqeedah: 'Aqeedah',
      seerah: 'Sira',
      hadith: 'Hadith',

      cultureGeneral: 'Culture générale',
      inheritance: 'Héritage',
      financialFiqh: 'Fiqh financier',
      usulFiqh: 'Usul al-Fiqh',
      tafsir: 'Tafsir',
      familyFiqh: 'Fiqh familial',

      openFolder: 'Ouvrir',
      contactTitle: 'Contact',
      contactDescription: '',
      phone: 'Téléphone',
      email: 'Email',
      ccp: 'CCP',
      branches: 'Branches',
      branch1: 'Idimco',
      branch2: 'Aghil El Borj',
      branch3: 'Retaj Mall',

      name: 'Nom',
      yourEmail: 'Email',
      message: 'Message',
      send: 'Envoyer',
      messageSent: 'Envoyé',

      copyright: '© 2025',
      scrollToTop: 'Haut',
    },
  },

  en: {
    translation: {
      home: 'Home',
      about: 'About',
      sections: 'Main Sections',
      projects: 'Projects',
      news: 'News',
      library: 'Library',
      contact: 'Contact',
      login: 'Login',

      admin: 'Admin',
      teacher: 'Teacher',
      student: 'Student',
      parent: 'Parent',

      heroTitle: 'Sidi Touati Institute',
      heroSubtitle: 'Islamic Education',
      heroDescription: 'Islamic learning',
      learnMore: 'Learn More',

      libraryTitle: 'Library',
      libraryWelcome: 'Welcome',
      libraryDescription: 'Access materials',
      firstYear: 'First Year',
      secondYear: 'Second Year',
      semester1: 'Semester 1',
      semester2: 'Semester 2',

      fiqh: 'Fiqh',
      quran: 'Quran',
      arabic: 'Arabic',
      aqeedah: 'Aqeedah',
      seerah: 'Seerah',
      hadith: 'Hadith',

      cultureGeneral: 'General Culture',
      inheritance: 'Inheritance',
      financialFiqh: 'Financial Fiqh',
      usulFiqh: 'Usul al-Fiqh',
      tafsir: 'Tafsir',
      familyFiqh: 'Family Fiqh',

      openFolder: 'Open Folder',
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'ar',
  fallbackLng: 'ar',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;