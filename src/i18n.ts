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
      
      // Subjects
      fiqh: 'الفقه',
      quran: 'القرآن الكريم',
      arabic: 'اللغة العربية',
      aqeedah: 'العقيدة',
      seerah: 'السيرة النبوية',
      hadith: 'الحديث',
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
      // Navigation
      home: 'Accueil',
      about: 'À Propos',
      sections: 'Sections Principales',
      projects: 'Projets Pédagogiques',
      news: 'Actualités',
      library: 'Bibliothèque Virtuelle',
      contact: 'Contact',
      login: 'Connexion',
      
      // Login Types
      admin: 'Membre Administratif',
      teacher: 'Enseignant',
      student: 'Étudiant',
      parent: 'Parent',
      
      // Hero
      heroTitle: 'Association Ihyae Institut Sidi Touati',
      heroSubtitle: "Pour l'Enseignement du Coran, des Qira'at et des Sciences Islamiques",
      heroDescription: "Diffuser l'enseignement coranique et les sciences islamiques, et former des étudiants maîtrisant la mémorisation, la récitation et les connaissances religieuses",
      learnMore: 'En Savoir Plus',
      
      // About
      aboutTitle: 'À Propos de l\'Institut',
      aboutDescription: "L'Institut Sidi Touati est un établissement d'enseignement islamique spécialisé dans l'enseignement du Coran, des Qira'at et des sciences islamiques. Nous visons à former une génération maîtrisant la mémorisation du Livre d'Allah et la compréhension des règles religieuses.",
      aboutMission: "Notre mission est de diffuser les connaissances utiles et d'éduquer la jeunesse aux valeurs islamiques authentiques à travers des programmes éducatifs d'excellence combinant authenticité et modernité.",
      
      // Main Sections
      sectionsTitle: 'Sections Principales',
      quranSection: 'Le Saint Coran',
      quranDesc: 'Mémorisation du Coran et enseignement du Tajweed et des Qira\'at',
      shariahSection: 'Sciences Islamiques',
      shariahDesc: 'Enseignement du Fiqh, Hadith, Aqeedah et langue arabe',
      preschoolSection: 'Préscolaire',
      preschoolDesc: 'Enseignement du Coran et des valeurs islamiques dès le jeune âge',
      
      // Projects
      projectsTitle: 'Projets Pédagogiques',
      projectsDescription: 'Nous proposons des programmes et activités variés pour enrichir l\'expérience éducative',
      trips: 'Sorties Éducatives',
      camps: 'Camps d\'Été',
      competitions: 'Concours Coraniques',
      
      // News
      newsTitle: 'Actualités',
      newsDescription: 'Suivez les dernières nouvelles et événements',
      enrollment: 'Inscriptions Ouvertes',
      enrollmentDesc: 'Les inscriptions pour la nouvelle année scolaire ont commencé',
      competition: 'Concours de Récitation',
      competitionDesc: 'Concours annuel de récitation coranique',
      event: 'Cérémonie de Remise',
      eventDesc: 'Honorer les étudiants mémorisant le Coran',
      
      // Library
      libraryTitle: 'Bibliothèque Virtuelle',
      libraryWelcome: 'Bienvenue dans la Bibliothèque Virtuelle pour les Étudiants en Sciences Islamiques',
      libraryDescription: 'La bibliothèque virtuelle offre aux étudiants un accès aux matériaux de cours classés par année et semestre',
      firstYear: 'Première Année',
      secondYear: 'Deuxième Année',
      semester1: 'Semestre 1',
      semester2: 'Semestre 2',
      
      // Subjects
      fiqh: 'Fiqh',
      quran: 'Coran',
      arabic: 'Langue Arabe',
      aqeedah: 'Aqeedah',
      seerah: 'Seerah',
      hadith: 'Hadith',
      openFolder: 'Ouvrir le Dossier',
      
      // Contact
      contactTitle: 'Contactez-nous',
      contactDescription: 'Nous serions ravis de vous entendre',
      phone: 'Téléphone',
      email: 'Email',
      ccp: 'Compte CCP',
      branches: 'Branches',
      branch1: 'Branche Idimco',
      branch2: 'Branche Aghil El Borj',
      branch3: 'Branche Retaj Mall',
      
      // Contact Form
      name: 'Nom',
      yourEmail: 'Votre Email',
      message: 'Message',
      send: 'Envoyer',
      messageSent: 'Votre message a été envoyé avec succès',
      
      // Footer
      copyright: '© 2025 Association Ihyae Institut Sidi Touati - Tous droits réservés',
      scrollToTop: 'Retour en Haut',
    },
  },
  en: {
    translation: {
      // Navigation
      home: 'Home',
      about: 'About',
      sections: 'Main Sections',
      projects: 'Educational Projects',
      news: 'News',
      library: 'Virtual Library',
      contact: 'Contact',
      login: 'Login',
      
      // Login Types
      admin: 'Admin Member',
      teacher: 'Teacher',
      student: 'Student',
      parent: 'Parent',
      
      // Hero
      heroTitle: 'Association Ihyae Sidi Touati Institute',
      heroSubtitle: 'For Teaching the Qur\'an, Qira\'at, and Islamic Sciences',
      heroDescription: 'Spreading Quranic and Islamic sciences, and training students proficient in memorization, recitation, and religious knowledge',
      learnMore: 'Learn More',
      
      // About
      aboutTitle: 'About the Institute',
      aboutDescription: 'Sidi Touati Institute is an Islamic educational institution specialized in teaching the Qur\'an, Qira\'at, and Islamic sciences. We aim to prepare a generation proficient in memorizing the Book of Allah and understanding religious rulings.',
      aboutMission: 'Our mission is to spread beneficial knowledge and educate the youth on authentic Islamic values through distinguished educational programs that combine authenticity and modernity.',
      
      // Main Sections
      sectionsTitle: 'Main Sections',
      quranSection: 'Holy Qur\'an',
      quranDesc: 'Qur\'an memorization and teaching Tajweed and Qira\'at',
      shariahSection: 'Islamic Sciences',
      shariahDesc: 'Teaching Fiqh, Hadith, Aqeedah, and Arabic language',
      preschoolSection: 'Preschool',
      preschoolDesc: 'Teaching children the Qur\'an and Islamic values from a young age',
      
      // Projects
      projectsTitle: 'Educational Projects',
      projectsDescription: 'We offer diverse programs and activities to enrich the students\' educational experience',
      trips: 'Educational Trips',
      camps: 'Summer Camps',
      competitions: 'Quranic Competitions',
      
      // News
      newsTitle: 'Latest News',
      newsDescription: 'Follow the latest news and events',
      enrollment: 'Enrollment Open',
      enrollmentDesc: 'Enrollment for the new academic year has begun',
      competition: 'Recitation Competition',
      competitionDesc: 'Annual Quranic recitation competition',
      event: 'Award Ceremony',
      eventDesc: 'Honoring students who memorized the Qur\'an',
      
      // Library
      libraryTitle: 'Virtual Library',
      libraryWelcome: 'Welcome to the Virtual Library for Islamic Sciences Students',
      libraryDescription: 'The virtual library provides students with access to course materials categorized by year and semester',
      firstYear: 'First Year',
      secondYear: 'Second Year',
      semester1: 'Semester 1',
      semester2: 'Semester 2',
      
      // Subjects
      fiqh: 'Fiqh',
      quran: 'Qur\'an',
      arabic: 'Arabic Language',
      aqeedah: 'Aqeedah',
      seerah: 'Prophetic Biography',
      hadith: 'Hadith',
      openFolder: 'Open Folder',
      
      // Contact
      contactTitle: 'Contact Us',
      contactDescription: 'We would love to hear from you',
      phone: 'Phone',
      email: 'Email',
      ccp: 'CCP Account',
      branches: 'Branches',
      branch1: 'Idimco Branch',
      branch2: 'Aghil El Borj Branch',
      branch3: 'Retaj Mall Branch',
      
      // Contact Form
      name: 'Name',
      yourEmail: 'Your Email',
      message: 'Message',
      send: 'Send',
      messageSent: 'Your message has been sent successfully',
      
      // Footer
      copyright: '© 2025 Association Ihyae Sidi Touati Institute - All rights reserved',
      scrollToTop: 'Scroll to Top',
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ar',
    fallbackLng: 'ar',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
