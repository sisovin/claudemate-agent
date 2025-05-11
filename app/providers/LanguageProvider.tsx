"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

type Language = "en" | "km";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    "app.title": "ClaudeMate Agent",
    "app.description": "Your intelligent AI assistant",
    "nav.signOut": "Sign Out",
    "nav.profile": "Profile",
    "nav.settings": "Settings",
    "nav.dashboard": "Dashboard",
    "auth.signInWithGoogle": "Sign in with Google",
    "auth.signInWithGitHub": "Sign in with GitHub",
    "auth.learnMore": "Learn more",
    "auth.or": "OR",
    "auth.getStarted": "Get Started Now",
    "auth.alreadyHaveAccount": "Already have an account?",
    "auth.login": "Log in",
    "auth.signup": "Sign up",
    "auth.forgotPassword": "Forgot password?",
    "profile.title": "Profile",
    "profile.personalInfo": "Personal Information",
    "profile.name": "Full Name",
    "profile.email": "Email Address",
    "profile.avatar": "Profile Picture",
    "profile.bio": "Bio",
    "profile.updateProfile": "Update Profile",
    "settings.title": "Settings",
    "settings.account": "Account Settings",
    "settings.notifications": "Notifications",
    "settings.language": "Language",
    "settings.theme": "Theme",
    "settings.privacy": "Privacy",
    "settings.save": "Save Changes",
    "home.poweredBy": "Powered by Claude 3.7 Sonnet",
    "home.title": "Meet Your Claude Mate Agent",
    "home.subtitle":
      "Your intelligent AI assistant that helps with analysis, email drafting, and more—all with a simple conversation.",
    "home.getStarted": "Get Started Now",
    "features.title": "Everything you need",
    "features.description": "Explore what Claude Mate Agent can do for you",
    "features.messageAnalysis": "Message Analysis",
    "features.messageAnalysisDesc":
      "Analyze messages for sentiment, key topics, and insights",
    "features.emailWriting": "Email Writing",
    "features.emailWritingDesc":
      "Craft professional emails with just a few instructions",
    "features.realTimeChat": "Real-time Chat",
    "features.realTimeChatDesc":
      "Communicate with your agent in real-time with instant responses",
    "cta.title": "Ready to streamline your work?",
    "cta.description":
      "Join Claude Mate Agent today and experience the power of AI assistance.",
    "footer.copyright": "© 2025 Claude Mate Agent. All rights reserved.",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",
  },
  km: {
    "app.title": "ភ្នាក់ងារ ClaudeMate",
    "app.description": "ជំនួយការអេអាយឆ្លាតវៃរបស់អ្នក",
    "nav.signOut": "ចាកចេញ",
    "nav.profile": "ប្រូហ្វាល",
    "nav.settings": "ការកំណត់",
    "nav.dashboard": "ផ្ទាំងគ្រប់គ្រង",
    "auth.signInWithGoogle": "ចូលដោយប្រើ Google",
    "auth.signInWithGitHub": "ចូលដោយប្រើ GitHub",
    "auth.learnMore": "ស្វែងយល់បន្ថែម",
    "auth.or": "ឬក៏",
    "auth.getStarted": "ចាប់ផ្តើមឥឡូវនេះ",
    "auth.alreadyHaveAccount": "មានគណនីរួចហើយឬ?",
    "auth.login": "ចូល",
    "auth.signup": "ចុះឈ្មោះ",
    "auth.forgotPassword": "ភ្លេចពាក្យសម្ងាត់?",
    "profile.title": "ប្រូហ្វាល",
    "profile.personalInfo": "ព័ត៌មានផ្ទាល់ខ្លួន",
    "profile.name": "ឈ្មោះពេញ",
    "profile.email": "អាសយដ្ឋានអ៊ីមែល",
    "profile.avatar": "រូបភាពប្រូហ្វាល",
    "profile.bio": "ជីវប្រវត្តិ",
    "profile.updateProfile": "ធ្វើបច្ចុប្បន្នភាពប្រូហ្វាល",
    "settings.title": "ការកំណត់",
    "settings.account": "ការកំណត់គណនី",
    "settings.notifications": "ការជូនដំណឹង",
    "settings.language": "ភាសា",
    "settings.theme": "រូបរាង",
    "settings.privacy": "ភាពឯកជន",
    "settings.save": "រក្សាទុកការផ្លាស់ប្តូរ",
    "home.poweredBy": "ដំណើរការដោយ Claude 3.7 Sonnet",
    "home.title": "ជួបជាមួយភ្នាក់ងារ Claude Mate របស់អ្នក",
    "home.subtitle":
      "ជំនួយការអេអាយឆ្លាតវៃរបស់អ្នកដែលជួយក្នុងការវិភាគ សរសេរអ៊ីមែល និងច្រើនទៀត - ទាំងអស់នេះជាមួយនឹងការសន្ទនាសាមញ្ញ។",
    "home.getStarted": "ចាប់ផ្តើមឥឡូវនេះ",
    "features.title": "អ្វីគ្រប់យ៉ាងដែលអ្នកត្រូវការ",
    "features.description":
      "ស្វែងយល់ពីអ្វីដែល Claude Mate Agent អាចធ្វើសម្រាប់អ្នក",
    "features.messageAnalysis": "ការវិភាគសារ",
    "features.messageAnalysisDesc":
      "វិភាគសារសម្រាប់អារម្មណ៍ ប្រធានបទសំខាន់ និងការយល់ដឹង",
    "features.emailWriting": "ការសរសេរអ៊ីមែល",
    "features.emailWritingDesc": "បង្កើតអ៊ីមែលអាជីពជាមួយនឹងការណែនាំតិចតួច",
    "features.realTimeChat": "ជជែកពេលពិត",
    "features.realTimeChatDesc":
      "ទំនាក់ទំនងជាមួយភ្នាក់ងាររបស់អ្នកក្នុងពេលពិតជាមួយនឹងការឆ្លើយតបភ្លាមៗ",
    "cta.title": "រួចរាល់ក្នុងការបង្កើនប្រសិទ្ធភាពការងាររបស់អ្នក?",
    "cta.description":
      "ចូលរួមជាមួយ Claude Mate Agent នៅថ្ងៃនេះ និងទទួលបានបទពិសោធន៍នៃអំណាចជំនួយ AI។",
    "footer.copyright": "© 2025 ភ្នាក់ងារ Claude Mate។ រក្សាសិទ្ធិគ្រប់យ៉ាង។",
    "footer.privacy": "គោលការណ៍ឯកជនភាព",
    "footer.terms": "លក្ខខណ្ឌនៃសេវាកម្ម",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    // Load language preference from localStorage on component mount
    const savedLang = localStorage.getItem(
      "preferred-language"
    ) as Language | null;
    if (savedLang && (savedLang === "en" || savedLang === "km")) {
      setLanguage(savedLang);
    }
  }, []);

  // Save language preference to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("preferred-language", language);
    // Update the document lang attribute
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
