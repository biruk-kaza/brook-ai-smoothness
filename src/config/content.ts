// ===============================================
// BROOK AI - CONTENT CONFIGURATION FILE
// Edit this file to update website content easily
// ===============================================

export const siteConfig = {
  name: "BROOK AI",
  tagline: {
    en: "Transforming Businesses with Intelligent Solutions",
    am: "ንግዶችን በብልህ መፍትሄዎች መቀየር",
  },
  description: {
    en: "Ethiopia's premier AI agency delivering cutting-edge automation, consulting, and web development solutions.",
    am: "የኢትዮጵያ ቀዳሚ የAI ኤጀንሲ ዘመናዊ አውቶሜሽን፣ አማካሪ እና የድር ልማት መፍትሄዎችን ያቀርባል።",
  },
};

export const navigation = {
  links: [
    { href: "/", label: { en: "Home", am: "መነሻ" } },
    { href: "/about", label: { en: "About Us", am: "ስለ እኛ" } },
    { href: "/services", label: { en: "Services", am: "አገልግሎቶች" } },
    { href: "/pricing", label: { en: "Pricing", am: "ዋጋ" } },
    { href: "/testimonials", label: { en: "Testimonials", am: "ምስክርነቶች" } },
    { href: "/contact", label: { en: "Contact Us", am: "ያግኙን" } },
  ],
};

export const heroContent = {
  badge: {
    en: "AI automation, consulting and web development",
    am: "AI አውቶሜሽን፣ አማካሪነት እና የድር ልማት",
  },
  title: {
    en: "AI automation, consulting and web development for Ethiopian businesses.",
    am: "ለኢትዮጵያ ንግዶች የAI አውቶሜሽን፣ አማካሪነት እና የድር ልማት።",
  },
  highlight: {
    en: "",
    am: "",
  },
  subtitle: {
    en: "BROOK AI is an agency in Addis Ababa. We automate repetitive work, help you decide where AI fits, and build the websites and web applications your business runs on.",
    am: "ብሩክ AI በአዲስ አበባ የሚገኝ ኤጀንሲ ነው። ተደጋጋሚ ስራዎችን እናሳልጣለን፣ AI የት እንደሚስማማ እንዲወስኑ እንረዳለን፣ እንዲሁም ንግድዎ የሚተማመንባቸውን ድረ-ገጾች እና የድር አፕሊኬሽኖች እንገነባለን።",
  },
  cta: {
    primary: { en: "Get started", am: "ይጀምሩ" },
    secondary: { en: "See our services", am: "አገልግሎቶቻችንን ይመልከቱ" },
  },
};

export const services = [
  {
    id: "ai-automation",
    icon: "Cpu",
    title: { en: "AI Automation", am: "AI አውቶሜሽን" },
    shortDesc: {
      en: "Streamline operations with intelligent automation solutions",
      am: "በብልህ አውቶሜሽን መፍትሄዎች ስራዎችን ያቀላጥፉ",
    },
    fullDesc: {
      en: "Transform your business processes with our cutting-edge AI automation solutions. We implement intelligent systems that reduce manual work, minimize errors, and dramatically increase efficiency across your organization.",
      am: "የንግድ ሂደቶችዎን በዘመናዊ የAI አውቶሜሽን መፍትሄዎቻችን ይለውጡ። የእጅ ስራን የሚቀንሱ፣ ስህተቶችን የሚቀንሱ እና በድርጅትዎ ውስጥ ውጤታማነትን በከፍተኛ ሁኔታ የሚጨምሩ ብልህ ስርዓቶችን እንተገብራለን።",
    },
    features: {
      en: [
        "Workflow Automation",
        "Document Processing",
        "Intelligent Process Automation",
        "Predictive Analytics",
        "Data Pipeline Automation",
      ],
      am: [
        "የስራ ፍሰት አውቶሜሽን",
        "የሰነድ ሂደት",
        "ብልህ የሂደት አውቶሜሽን",
        "ትንበያ ትንተና",
        "የመረጃ ቧንቧ መስመር አውቶሜሽን",
      ],
    },
  },
  {
    id: "ai-consulting",
    icon: "Brain",
    title: { en: "AI Consulting", am: "AI አማካሪ" },
    shortDesc: {
      en: "Strategic guidance for your AI transformation journey",
      am: "ለAI ለውጥ ጉዞዎ ስትራቴጂካዊ መመሪያ",
    },
    fullDesc: {
      en: "Navigate the complex world of artificial intelligence with our expert consulting services. We help you identify opportunities, develop AI strategies, and implement solutions that align with your business goals.",
      am: "በባለሙያ አማካሪ አገልግሎቶቻችን የአርቴፊሻል ኢንተለጀንስ ውስብስብ ዓለምን ይዳስሱ። እድሎችን ለመለየት፣ የAI ስትራቴጂዎችን ለማዘጋጀት እና ከንግድ ግቦችዎ ጋር የሚጣጣሙ መፍትሄዎችን ለመተግበር እንረዳዎታለን።",
    },
    features: {
      en: [
        "AI Readiness Assessment",
        "Strategy Development",
        "Technology Selection",
        "Implementation Roadmap",
        "Training & Support",
      ],
      am: [
        "የAI ዝግጁነት ግምገማ",
        "የስትራቴጂ ልማት",
        "የቴክኖሎጂ ምርጫ",
        "የትግበራ ካርታ",
        "ስልጠና እና ድጋፍ",
      ],
    },
  },
  {
    id: "web-development",
    icon: "Globe",
    title: { en: "Web Development", am: "የድር ልማት" },
    shortDesc: {
      en: "Modern, responsive websites that drive results",
      am: "ዘመናዊ፣ ምላሽ የሚሰጡ ድረ-ገጾች ውጤት የሚያመጡ",
    },
    fullDesc: {
      en: "Create stunning digital experiences with our web development services. From responsive websites to complex web applications, we build solutions that engage users and drive business growth.",
      am: "በድር ልማት አገልግሎቶቻችን አስደናቂ ዲጂታል ተሞክሮዎችን ይፍጠሩ። ከምላሽ ሰጪ ድረ-ገጾች እስከ ውስብስብ የድር አፕሊኬሽኖች፣ ተጠቃሚዎችን የሚያሳትፉ እና የንግድ እድገትን የሚያራምዱ መፍትሄዎችን እንገነባለን።",
    },
    features: {
      en: [
        "Custom Web Applications",
        "E-commerce Solutions",
        "Progressive Web Apps",
        "API Development",
        "Performance Optimization",
      ],
      am: [
        "ብጁ የድር አፕሊኬሽኖች",
        "የኢ-ኮሜርስ መፍትሄዎች",
        "ተራማጅ የድር መተግበሪያዎች",
        "API ልማት",
        "የአፈጻጸም ማመቻቸት",
      ],
    },
  },
];

// Prices are real commercial commitments, so there is deliberately no built-in placeholder pricing.
// Add plans in /admin → Pricing. Until then the site says to contact BROOK AI for a quote.
export const pricingPlans: {
  id: string;
  name: { en: string; am: string };
  price: string;
  currency: string;
  period: { en: string; am: string };
  description: { en: string; am: string };
  features: { en: string[]; am: string[] };
  highlighted: boolean;
}[] = [];

// Testimonials must come from real clients: add them in /admin → Testimonials.
export const testimonials: {
  id: number;
  name: string;
  role: { en: string; am: string };
  image: string;
  content: { en: string; am: string };
  rating: number;
}[] = [];

// Team members are added in /admin → About & team.
export const teamMembers: {
  id: number;
  name: string;
  role: { en: string; am: string };
  image: string;
  bio: { en: string; am: string };
}[] = [];

export const contactInfo = {
  location: {
    en: "Addis Ababa, Ethiopia",
    am: "አዲስ አበባ፣ ኢትዮጵያ",
  },
  address: {
    en: "Kazanchis, Osak Business Center",
    am: "ካዛንቺስ፣ ኦሳክ ቢዝነስ ሴንተር",
  },
  email: "birukkida825@gmail.com",
  phone: "+251 9 49977197",
  hours: {
    en: "Monday - Friday: 9:00 AM - 6:00 PM",
    am: "ሰኞ - አርብ: 9:00 ጠዋት - 6:00 ከሰዓት",
  },
};

export const footerContent = {
  description: {
    en: "Ethiopia's leading AI agency, transforming businesses through intelligent solutions and cutting-edge technology.",
    am: "የኢትዮጵያ ቀዳሚ AI ኤጀንሲ፣ ንግዶችን በብልህ መፍትሄዎች እና ዘመናዊ ቴክኖሎጂ እየቀየረ ያለ።",
  },
  copyright: {
    en: "© 2024 BROOK AI. All rights reserved.",
    am: "© 2024 ብሩክ AI። መብቱ በሕግ የተጠበቀ ነው።",
  },
};

export const aboutContent = {
  mission: {
    title: { en: "Our Mission", am: "ተልእኳችን" },
    content: {
      en: "To democratize access to artificial intelligence for Ethiopian businesses, enabling them to compete on a global scale while preserving local values and understanding.",
      am: "ለኢትዮጵያ ንግዶች የአርቴፊሻል ኢንተለጀንስ ተደራሽነትን ማስፋፋት፣ የአካባቢ እሴቶችን እና ግንዛቤን ሲጠብቁ በዓለም አቀፍ ደረጃ እንዲወዳደሩ ማስቻል።",
    },
  },
  vision: {
    title: { en: "Our Vision", am: "ራዕያችን" },
    content: {
      en: "To be the catalyst that positions Ethiopia as a leading hub for AI innovation in Africa, fostering a new generation of tech-enabled businesses.",
      am: "ኢትዮጵያን በአፍሪካ ለAI ፈጠራ እንደ ቀዳሚ ማዕከል የሚያስቀምጥ እና በቴክ የነቁ አዳዲስ ንግዶችን የሚያሳድግ ማበረታቻ መሆን።",
    },
  },
};

// UI Strings for buttons, labels, etc.
export const uiStrings = {
  getStarted: { en: "Get Started", am: "ይጀምሩ" },
  learnMore: { en: "Learn More", am: "ተጨማሪ ይወቁ" },
  contactUs: { en: "Contact Us", am: "ያግኙን" },
  viewAll: { en: "View All", am: "ሁሉንም ይመልከቱ" },
  sendMessage: { en: "Send Message", am: "መልእክት ይላኩ" },
  name: { en: "Name", am: "ስም" },
  email: { en: "Email", am: "ኢሜይል" },
  message: { en: "Message", am: "መልእክት" },
  subject: { en: "Subject", am: "ርዕሰ ጉዳይ" },
  choosePackage: { en: "Choose Package", am: "ፓኬጅ ይምረጡ" },
  mostPopular: { en: "Most Popular", am: "በጣም ታዋቂ" },
  ourServices: { en: "Our Services", am: "አገልግሎቶቻችን" },
  ourTeam: { en: "Our Team", am: "ቡድናችን" },
  testimonials: { en: "Testimonials", am: "ምስክርነቶች" },
  pricingPlans: { en: "Pricing Plans", am: "የዋጋ ዕቅዶች" },
  getInTouch: { en: "Get in Touch", am: "ይገናኙ" },
  readyToTransform: { en: "Ready to Transform?", am: "ለመቀየር ዝግጁ ነዎት?" },
  scheduleCall: { en: "Schedule a Call", am: "ጥሪ ያስይዙ" },
  backToHome: { en: "Back to Home", am: "ወደ መነሻ ተመለስ" },
  features: { en: "Features", am: "ባህሪያት" },
};
