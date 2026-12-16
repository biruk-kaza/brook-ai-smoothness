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

export const pricingPlans = [
  {
    id: "starter",
    name: { en: "Starter", am: "ጀማሪ" },
    price: "15,000",
    currency: "ETB",
    period: { en: "/month", am: "/ወር" },
    description: {
      en: "Perfect for small businesses starting their AI journey",
      am: "የAI ጉዞቸውን ለሚጀምሩ አነስተኛ ንግዶች ተስማሚ",
    },
    features: {
      en: [
        "Basic AI Consultation",
        "1 Automation Workflow",
        "Email Support",
        "Monthly Reports",
        "Basic Analytics",
      ],
      am: [
        "መሰረታዊ የAI ምክክር",
        "1 አውቶሜሽን ስራ ፍሰት",
        "የኢሜይል ድጋፍ",
        "ወርሃዊ ሪፖርቶች",
        "መሰረታዊ ትንተና",
      ],
    },
    highlighted: false,
  },
  {
    id: "professional",
    name: { en: "Professional", am: "ፕሮፌሽናል" },
    price: "45,000",
    currency: "ETB",
    period: { en: "/month", am: "/ወር" },
    description: {
      en: "Ideal for growing businesses ready to scale",
      am: "ለማደግ ዝግጁ ለሆኑ ንግዶች ተስማሚ",
    },
    features: {
      en: [
        "Advanced AI Strategy",
        "5 Automation Workflows",
        "Priority Support",
        "Weekly Reports",
        "Advanced Analytics",
        "Custom Integrations",
        "Dedicated Account Manager",
      ],
      am: [
        "የላቀ የAI ስትራቴጂ",
        "5 አውቶሜሽን ስራ ፍሰቶች",
        "ቅድሚያ የሚሰጠው ድጋፍ",
        "ሳምንታዊ ሪፖርቶች",
        "የላቀ ትንተና",
        "ብጁ ውህደቶች",
        "የተለየ የመለያ አስተዳዳሪ",
      ],
    },
    highlighted: true,
  },
  {
    id: "enterprise",
    name: { en: "Enterprise", am: "ኢንተርፕራይዝ" },
    price: "Custom",
    currency: "",
    period: { en: "", am: "" },
    description: {
      en: "Tailored solutions for large organizations",
      am: "ለትላልቅ ድርጅቶች የተበጁ መፍትሄዎች",
    },
    features: {
      en: [
        "Full AI Transformation",
        "Unlimited Workflows",
        "24/7 Premium Support",
        "Real-time Dashboards",
        "Custom AI Models",
        "On-premise Deployment",
        "Dedicated Team",
        "SLA Guarantee",
      ],
      am: [
        "ሙሉ የAI ለውጥ",
        "ያልተገደበ ስራ ፍሰቶች",
        "24/7 ፕሪሚየም ድጋፍ",
        "ቅጽበታዊ ዳሽቦርዶች",
        "ብጁ AI ሞዴሎች",
        "በቦታው ላይ ማሰማራት",
        "የተለየ ቡድን",
        "SLA ዋስትና",
      ],
    },
    highlighted: false,
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Abebe Kebede",
    role: { en: "CEO, TechEthiopia", am: "ዋና ስራ አስፈጻሚ፣ ቴክኢትዮጵያ" },
    image: "/placeholder.svg",
    content: {
      en: "BROOK AI transformed our customer service with their intelligent automation solutions. We've seen a 40% reduction in response time and our customers love it!",
      am: "ብሩክ AI በብልህ አውቶሜሽን መፍትሄአቸው የደንበኛ አገልግሎታችንን ቀይሯል። በምላሽ ጊዜ 40% ቅናሽ አይተናል እና ደንበኞቻችን ይወዱታል!",
    },
    rating: 5,
  },
  {
    id: 2,
    name: "Sara Tesfaye",
    role: { en: "Operations Director, AddisBank", am: "የስራ ዳይሬክተር፣ አዲስ ባንክ" },
    image: "/placeholder.svg",
    content: {
      en: "The automation solutions implemented by BROOK AI have revolutionized our back-office operations. Highly recommended for any business looking to modernize.",
      am: "በብሩክ AI የተተገበሩ የአውቶሜሽን መፍትሄዎች የድጋፍ ቢሮ ስራችንን አብዮት አድርገዋል። ለማዘመን ለሚፈልግ ማንኛውም ንግድ በጣም የሚመከር።",
    },
    rating: 5,
  },
  {
    id: 3,
    name: "Daniel Hailu",
    role: { en: "Founder, EthioLogistics", am: "መስራች፣ ኢትዮሎጂስቲክስ" },
    image: "/placeholder.svg",
    content: {
      en: "Working with BROOK AI was a game-changer. Their web development team built us a platform that handles our entire supply chain seamlessly.",
      am: "ከብሩክ AI ጋር መስራት ለውጥ አምጪ ነበር። የድር ልማት ቡድናቸው መላውን የአቅርቦት ሰንሰለት በተቀላጠፈ ሁኔታ የሚያስተናግድ መድረክ ገንብቶልናል።",
    },
    rating: 5,
  },
];

export const teamMembers = [
  {
    id: 1,
    name: "Biruk Kidane",
    role: { en: "Founder & CEO", am: "መስራች እና ዋና ስራ አስፈጻሚ" },
    image: "/placeholder.svg",
    bio: {
      en: "Visionary leader with 10+ years in AI and technology innovation.",
      am: "ከ10+ አመት በላይ በAI እና በቴክኖሎጂ ፈጠራ ያለው ራዕይ ያለው መሪ።",
    },
  },
  {
    id: 2,
    name: "Hana Mekonnen",
    role: { en: "Head of AI Solutions", am: "የAI መፍትሄዎች ኃላፊ" },
    image: "/placeholder.svg",
    bio: {
      en: "Expert in machine learning and enterprise AI implementation.",
      am: "በማሽን ትምህርት እና በድርጅት AI ትግበራ ባለሙያ።",
    },
  },
  {
    id: 3,
    name: "Yonas Tadesse",
    role: { en: "Lead Developer", am: "ዋና ገንቢ" },
    image: "/placeholder.svg",
    bio: {
      en: "Full-stack expert building scalable, modern web applications.",
      am: "ሊለኩ የሚችሉ ዘመናዊ የድር አፕሊኬሽኖችን የሚገነባ ሙሉ-ስታክ ባለሙያ።",
    },
  },
];

export const contactInfo = {
  location: {
    en: "Addis Ababa, Ethiopia",
    am: "አዲስ አበባ፣ ኢትዮጵያ",
  },
  address: {
    en: "kazanchis, osak business center",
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
  stats: [
    { value: "50+", label: { en: "Projects Delivered", am: "የተጠናቀቁ ፕሮጀክቶች" } },
    { value: "30+", label: { en: "Happy Clients", am: "ደስተኛ ደንበኞች" } },
    { value: "95%", label: { en: "Client Retention", am: "የደንበኛ ማቆየት" } },
    { value: "3+", label: { en: "Years Experience", am: "ዓመታት ልምድ" } },
  ],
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
  dashboard: { en: "Dashboard", am: "ዳሽቦርድ" },
};
