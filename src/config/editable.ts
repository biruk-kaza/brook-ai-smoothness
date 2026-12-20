// ===============================================
// BROOK AI - EDITABLE COPY REGISTRY
//
// Every string listed here can be edited from /admin → "Page text".
// The value in `default` is what the site shows until someone saves a change.
// To make a new piece of text editable: add it here, then read it in a component
// with `const { c } = useCopy(); c('your.key')`.
// ===============================================
import { uiStrings, contactInfo } from '@/config/content';

export type Bi = { en: string; am: string };

export interface ListField {
  key: string;
  label: string;
  /** bilingual fields are stored as { en, am } */
  bilingual: boolean;
  multiline?: boolean;
}

interface Base {
  key: string;
  label: string;
  hint?: string;
}

export type EditableDef =
  | (Base & { kind: 'text' | 'textarea'; default: Bi })
  | (Base & { kind: 'plain'; default: string; placeholder?: string })
  | (Base & { kind: 'image'; default: string })
  | (Base & { kind: 'toggle'; default: boolean })
  | (Base & {
      kind: 'list';
      itemLabel: string;
      fields: ListField[];
      default: Record<string, unknown>[];
    });

export interface EditableGroup {
  id: string;
  title: string;
  description: string;
  /** public page where the change is visible */
  path?: string;
  fields: EditableDef[];
}

const t = (en: string, am: string): Bi => ({ en, am });

export const EDITABLE_GROUPS: EditableGroup[] = [
  {
    id: 'site',
    title: 'Site-wide',
    description: 'Logo, search-engine text, WhatsApp number, header buttons and the chat widget.',
    path: '/',
    fields: [
      { key: 'site.logo', kind: 'image', label: 'Logo image', hint: 'Optional. Square image, at least 128 px. Leave empty to use the built-in mark.', default: '' },
      { key: 'site.seo_title', kind: 'text', label: 'Browser tab title', hint: 'Also used by search engines on the home page.', default: t('BROOK AI — AI Automation, Consulting & Web Engineering', 'ብሩክ AI — AI አውቶሜሽን፣ አማካሪነት እና የድር ልማት') },
      { key: 'site.seo_description', kind: 'textarea', label: 'Search-engine description', hint: 'Keep it under about 160 characters.', default: t('BROOK AI is an AI automation, consulting, and software engineering studio in Addis Ababa building reliable workflows and modern web platforms.', 'ብሩክ AI በአዲስ አበባ የሚገኝ የAI አውቶሜሽን፣ አማካሪነት እና የድር ልማት ኤጀንሲ ነው።') },
      { key: 'site.whatsapp', kind: 'plain', label: 'WhatsApp number', hint: 'International format. Used by the WhatsApp links in the footer, contact page and quick-contact menu.', placeholder: '+251 9 49977197', default: '+251 9 49977197' },
      { key: 'site.nav_cta', kind: 'text', label: 'Header button', default: t('Start a project', 'ፕሮጀክት ይጀምሩ') },
      { key: 'site.nav_signin', kind: 'text', label: 'Header sign-in link', default: t('Sign in', 'ይግቡ') },
      { key: 'float.open', kind: 'text', label: 'Quick-contact button (closed)', default: t('Talk to us', 'ያነጋግሩን') },
      { key: 'float.close', kind: 'text', label: 'Quick-contact button (open)', default: t('Close', 'ዝጋ') },
      { key: 'float.message', kind: 'text', label: 'Quick-contact “message” link', default: t('Send message', 'መልእክት ይላኩ') },
      { key: 'chat.enabled', kind: 'toggle', label: 'Show the chat assistant', hint: 'Applies the next time a visitor loads the site.', default: true },
      { key: 'chat.title', kind: 'text', label: 'Chat window title', default: t('Brook AI', 'ብሩክ AI') },
      { key: 'chat.subtitle', kind: 'text', label: 'Chat window subtitle', default: t('AI Assistant', 'AI ረዳት') },
      { key: 'chat.greeting', kind: 'textarea', label: 'Chat greeting', hint: 'One message per line.', default: t('Hi there! 👋\nMy name is Brook. How can I assist you today?', 'ሰላም! 👋\nእኔ ብሩክ ነኝ። እንዴት ልርዳዎት?') },
      { key: 'chat.placeholder', kind: 'text', label: 'Chat input placeholder', default: t('Type your question..', 'ጥያቄዎን ይጻፉ..') },
    ],
  },
  {
    id: 'home',
    title: 'Home page',
    description: 'The animated workflow demo under the headline and the headings of each home section. The headline itself is in the Home tab.',
    path: '/',
    fields: [
      {
        key: 'home.workflows',
        kind: 'list',
        label: 'Workflow demo',
        hint: 'Each item is one tab in the animated demo: something comes in, BROOK AI processes it, something goes out.',
        itemLabel: 'Workflow',
        fields: [
          { key: 'tab', label: 'Tab name', bilingual: true },
          { key: 'triggerTitle', label: 'Step 1 · title', bilingual: true },
          { key: 'triggerMeta', label: 'Step 1 · detail', bilingual: true },
          { key: 'processorTitle', label: 'Step 2 · title', bilingual: true },
          { key: 'processorDetail', label: 'Step 2 · detail', bilingual: true },
          { key: 'outputTitle', label: 'Step 3 · title', bilingual: true },
          { key: 'outputMeta', label: 'Step 3 · detail', bilingual: true },
        ],
        default: [
          { tab: t('Customer Inbox', 'የደንበኛ መልዕክት'), triggerTitle: t('Telegram & WhatsApp Inquiry', 'ቴሌግራም እና ዋትስአፕ ጥያቄ'), triggerMeta: t('Amharic / English message received', 'በአማርኛ / እንግሊዝኛ መልዕክት ደርሷል'), processorTitle: t('BROOK AI Router', 'ብሩክ AI አስተላላፊ'), processorDetail: t('Classifies intent, checks catalog & drafts reply', 'ፍላጎትን ይለያል፣ ካታሎግን ያጣራል፣ መልስ ያዘጋጃል'), outputTitle: t('Instant Reply & CRM Log', 'ፈጣን መልስ እና CRM ምዝገባ'), outputMeta: t('Synced to team dashboard', 'ወደ ቡድን ዳሽቦርድ ተመዝግቧል') },
          { tab: t('Bookings', 'ቀጠሮዎች'), triggerTitle: t('Client Consultation Request', 'የደንበኛ ቀጠሮ ጥያቄ'), triggerMeta: t('Web form or chat slot selected', 'ከድረ-ገጽ ወይም ቻት ሰዓት ተመርጧል'), processorTitle: t('Schedule & Prep Agent', 'የቀጠሮ እና ዝግጅት ወኪል'), processorDetail: t('Verifies availability & creates brief', 'ክፍት ሰዓት ያረጋግጣል፣ ማጠቃለያ ያዘጋጃል'), outputTitle: t('Calendar Invite Sent', 'የቀጠሮ ግብዣ ተልኳል'), outputMeta: t('SMS + Email confirmation delivered', 'በSMS እና ኢሜይል ማረጋገጫ ተልኳል') },
          { tab: t('Invoices', 'ደረሰኞች'), triggerTitle: t('PDF Receipt / Order Sheet', 'PDF ደረሰኝ / የትዕዛዝ ዝርዝር'), triggerMeta: t('Uploaded by operations staff', 'በኦፕሬሽን ቡድን ተጭኗል'), processorTitle: t('Document Extraction Engine', 'የሰነድ መረጃ ማውጫ'), processorDetail: t('Extracts line items, VAT & ETB totals', 'ዝርዝሮችን፣ VAT እና የብር ድምርን ያወጣል'), outputTitle: t('Reconciled Ledger Entry', 'የተመዘገበ የሂሳብ መዝገብ'), outputMeta: t('Exported to ERP & Google Sheets', 'ወደ ERP እና Google Sheets ተልኳል') },
        ],
      },
      { key: 'process.heading', kind: 'text', label: '“How we deliver” heading', default: t('How we deliver', 'እንዴት እንደምንሰራ') },
      {
        key: 'process.steps',
        kind: 'list',
        label: '“How we deliver” steps',
        hint: 'Shown on the home, testimonials and service pages. The step numbers are added automatically.',
        itemLabel: 'Step',
        fields: [
          { key: 'title', label: 'Title', bilingual: true },
          { key: 'desc', label: 'Description', bilingual: true, multiline: true },
        ],
        default: [
          { title: t('Discover', 'ማዳመጥ'), desc: t('We map your current operations and pinpoint where manual bottlenecks slow the team down.', 'የአሁኑን የስራ ሂደትዎን እናጠናለን፣ ጊዜ የሚባክንባቸውን ቦታዎች እንለያለን።') },
          { title: t('Architect', 'ማቀድ'), desc: t('We define clear scope, milestones, and measurable targets before writing production code.', 'ግልጽ የስራ ወሰን፣ ደረጃዎች እና የሚለኩ ግቦችን አስቀድመን እንነድፋለን።') },
          { title: t('Build', 'መገንባት'), desc: t('We ship in fast, verifiable increments your team can test in real workflows.', 'ቡድንዎ በቀጥታ ሊሞክራቸው በሚችሉ ፈጣን ደረጃዎች እንገነባለን።') },
          { title: t('Support', 'ድጋፍ'), desc: t('We monitor reliability, train your staff, and iterate as your business scales.', 'አስተማማኝነትን እንከታተላለን፣ ቡድንዎን እናሰለጥናለን፣ እያሳደግን እንቀጥላለን።') },
        ],
      },
      { key: 'ui.pricingPlans', kind: 'text', label: 'Pricing section heading', default: uiStrings.pricingPlans },
      { key: 'pricing.blurb', kind: 'textarea', label: 'Pricing section intro', default: t('Predictable monthly retainers in Ethiopian birr. Custom scopes available for enterprise systems.', 'በኢትዮጵያ ብር የተተመኑ ወርሃዊ ዕቅዶች። ለትላልቅ ድርጅቶች ብጁ ዋጋ ይዘጋጃል።') },
      { key: 'ui.testimonials', kind: 'text', label: 'Testimonials section heading', default: uiStrings.testimonials },
      { key: 'ui.mostPopular', kind: 'text', label: '“Most popular” badge on a plan', default: uiStrings.mostPopular },
      { key: 'ui.choosePackage', kind: 'text', label: 'Pricing plan button', default: uiStrings.choosePackage },
    ],
  },
  {
    id: 'cta',
    title: 'Call-to-action band',
    description: 'The “Ready to automate?” block above the footer on most pages.',
    fields: [
      { key: 'cta.heading', kind: 'text', label: 'Heading', default: t('Ready to automate the busywork?', 'ተደጋጋሚ ሥራዎችን ለማሳለጥ ዝግጁ ነዎት?') },
      { key: 'cta.body', kind: 'textarea', label: 'Text', default: t('Send a brief outline of your workflow or software goal. We respond within one working day with clear next steps.', 'የስራ ፍሰትዎን ወይም የሶፍትዌር ፍላጎትዎን በአጭሩ ይላኩልን። በአንድ የስራ ቀን ውስጥ ግልጽ መልስ እንሰጣለን።') },
      { key: 'cta.button', kind: 'text', label: 'Button', default: t('Start a project', 'ፕሮጀክት ይጀምሩ') },
    ],
  },
  {
    id: 'services',
    title: 'Services pages',
    description: 'Labels on the services list and on each service page. The services themselves are in the Services tab.',
    path: '/services',
    fields: [
      { key: 'ui.learnMore', kind: 'text', label: '“Learn more” button', default: uiStrings.learnMore },
      { key: 'ui.features', kind: 'text', label: '“Features” heading', default: uiStrings.features },
      { key: 'service.included', kind: 'text', label: '“What’s included” heading', default: t("What's included", 'የተካተተ') },
      { key: 'service.back', kind: 'text', label: '“All services” back link', default: t('All services', 'ሁሉም አገልግሎቶች') },
      { key: 'ui.getStarted', kind: 'text', label: 'Service page button', default: uiStrings.getStarted },
    ],
  },
  {
    id: 'about',
    title: 'About page',
    description: 'Values, numbers and the team heading. Mission, vision and team members are in the About tab.',
    path: '/about',
    fields: [
      { key: 'about.values_heading', kind: 'text', label: 'Values heading', default: t('What guides our engineering', 'ኢንጂነሪንጋችንን የሚመሩ እሴቶች') },
      {
        key: 'about.values',
        kind: 'list',
        label: 'Values',
        itemLabel: 'Value',
        fields: [
          { key: 'name', label: 'Name', bilingual: true },
          { key: 'text', label: 'Description', bilingual: true, multiline: true },
        ],
        default: [
          { name: t('Clarity', 'ግልጽነት'), text: t('We explain every system in plain language with zero jargon or hidden complexity.', 'እያንዳንዱን ሥርዓት ያለ ውስብስብ ቃላት በቀላል ቋንቋ እናስረዳለን።') },
          { name: t('Usefulness', 'ጠቃሚነት'), text: t('Technology earns its place only when it removes real friction for your team.', 'ቴክኖሎጂ ዋጋ የሚኖረው ለቡድንዎ እውነተኛ ችግር ሲፈታ ብቻ ነው።') },
          { name: t('Local context', 'የአገር ውስጥ ሁኔታ'), text: t('Engineered for Ethiopian languages, payment rails, and day-to-day operations.', 'ለኢትዮጵያ ቋንቋዎች፣ የክፍያ ዘዴዎች እና የዕለት ተዕለት አሰራሮች የተነደፈ።') },
        ],
      },
      { key: 'about.stats_heading', kind: 'text', label: 'Numbers section label', hint: 'Read by screen readers only.', default: t('BROOK AI in numbers', 'ብሩክ AI በቁጥር') },
      {
        key: 'about.stats',
        kind: 'list',
        label: 'Numbers',
        hint: 'Only add figures you can stand behind. The section is hidden while this list is empty.',
        itemLabel: 'Number',
        fields: [
          { key: 'value', label: 'Value (for example 12)', bilingual: false },
          { key: 'label', label: 'Label', bilingual: true },
        ],
        default: [],
      },
      { key: 'ui.ourTeam', kind: 'text', label: 'Team heading', default: uiStrings.ourTeam },
    ],
  },
  {
    id: 'pricing',
    title: 'Pricing page',
    description: 'Page introduction and frequently asked questions. The plans themselves are in the Pricing tab.',
    path: '/pricing',
    fields: [
      { key: 'pricing.title', kind: 'text', label: 'Page title', default: t('Transparent Pricing', 'ግልጽ ዋጋ') },
      { key: 'pricing.description', kind: 'textarea', label: 'Page introduction', default: t('Choose the tier that matches your operational scale. All standard plans are billed in Ethiopian birr.', 'ለንግድዎ የሚስማማውን ዕቅድ ይምረጡ። ሁሉም ዋጋዎች በኢትዮጵያ ብር ናቸው።') },
      { key: 'pricing.faq_heading', kind: 'text', label: 'Questions heading', default: t('Common questions', 'በተደጋጋሚ የሚጠየቁ ጥያቄዎች') },
      {
        key: 'pricing.faqs',
        kind: 'list',
        label: 'Questions and answers',
        itemLabel: 'Question',
        fields: [
          { key: 'q', label: 'Question', bilingual: true },
          { key: 'a', label: 'Answer', bilingual: true, multiline: true },
        ],
        default: [
          { q: t('Can I switch plans later?', 'በኋላ ዕቅዶችን መቀየር እችላለሁ?'), a: t('Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.', 'አዎ፣ በማንኛውም ጊዜ ዕቅድዎን ማሻሻል ወይም መቀነስ ይችላሉ። ለውጦች በሚቀጥለው የክፍያ ዑደትዎ ውስጥ ይንጸባረቃሉ።') },
          { q: t('What payment methods do you accept?', 'ምን የክፍያ ዘዴዎችን ይቀበላሉ?'), a: t('We accept Ethiopian bank transfers, mobile money (TeleBirr, CBE Birr), and international card payments.', 'የባንክ ዝውውሮችን፣ የሞባይል ገንዘብ (ቴሌብር፣ CBE ብር) እና በካርድ አለምአቀፍ ክፍያዎችን እንቀበላለን።') },
          { q: t('Is there a minimum contract period?', 'ዝቅተኛ የውል ጊዜ አለ?'), a: t('Starter and Professional plans are month-to-month. Enterprise agreements typically include a 12-month commitment.', 'የጀማሪ እና ፕሮፌሽናል ዕቅዶቻችን ወር በወር ናቸው። የኢንተርፕራይዝ ስምምነቶች በተለምዶ 12 ወር ዝቅተኛ አላቸው።') },
          { q: t('Do you offer custom solutions?', 'ብጁ መፍትሄዎችን ይሰጣሉ?'), a: t('Yes. Reach out with your workflow requirements and we will scope a tailored architecture and delivery schedule.', 'በፍጹም! የስራ ፍሰት ፍላጎቶችዎን ይንገሩን እና ለንግድዎ የተበጀ መፍትሄ እናዘጋጃለን።') },
        ],
      },
    ],
  },
  {
    id: 'testimonials',
    title: 'Testimonials page',
    description: 'Page introduction. The testimonials themselves are in the Testimonials tab.',
    path: '/testimonials',
    fields: [
      { key: 'testimonials.title', kind: 'text', label: 'Page title', default: t('Working with us', 'ከእኛ ጋር መስራት') },
      { key: 'testimonials.description', kind: 'textarea', label: 'Page introduction', default: t('Real feedback from businesses running BROOK AI automations and custom web platforms.', 'የብሩክ AI አውቶሜሽን እና የድር መድረኮችን ከሚጠቀሙ ንግዶች የተሰጡ አስተያየቶች።') },
      { key: 'testimonials.empty', kind: 'text', label: 'Message while there are no testimonials', default: t('Client stories are coming soon.', 'የደንበኞች ታሪክ በቅርቡ ይቀርባል።') },
    ],
  },
  {
    id: 'contact',
    title: 'Contact page and form',
    description: 'Page introduction and the wording of the contact form. Email, phone, address and hours are in the Contact tab.',
    path: '/contact',
    fields: [
      { key: 'ui.getInTouch', kind: 'text', label: 'Page title', default: uiStrings.getInTouch },
      { key: 'contact.description', kind: 'textarea', label: 'Page introduction', default: t('Describe your workflow, product idea, or bottleneck. We reply with clear questions or a scoped proposal.', 'የስራ ፍሰትዎን፣ የምርት ሃሳብዎን ወይም ችግርዎን ይግለጹ። በግልጽ ጥያቄ ወይም በዝርዝር ሃሳብ እንመልስልዎታለን።') },
      { key: 'form.subject_placeholder', kind: 'text', label: 'Subject placeholder', default: t('Workflow automation, web app, or advisory', 'የስራ ፍሰት አውቶሜሽን፣ የድር መተግበሪያ ወይም ምክክር') },
      { key: 'form.message_placeholder', kind: 'textarea', label: 'Message placeholder', default: t('Tell us what you want to automate or build, your timeline, and any tools you currently use...', 'ምን ማሳለጥ ወይም መገንባት እንደሚፈልጉ፣ የጊዜ ሰሌዳዎን እና የሚጠቀሙባቸውን መሳሪያዎች ይንገሩን...') },
      { key: 'form.send', kind: 'text', label: 'Send button', default: t('Send message', 'መልእክት ይላኩ') },
      { key: 'form.sending', kind: 'text', label: 'Send button while sending', default: t('Sending…', 'በመላክ ላይ…') },
      { key: 'form.success', kind: 'text', label: 'Message after a successful send', default: t('Message sent. We will reply within one working day.', 'መልእክትዎ ተልኳል። በአንድ የስራ ቀን ውስጥ እንመልሳለን።') },
    ],
  },
  {
    id: 'footer',
    title: 'Footer',
    description: 'Text at the bottom of every page.',
    fields: [
      { key: 'footer.tagline', kind: 'text', label: 'Tagline', default: t('Intelligent systems, engineered in Addis Ababa.', 'ብልህ ሥርዓቶች፣ በአዲስ አበባ የተገነቡ።') },
      { key: 'footer.cta', kind: 'text', label: 'Button', default: t('Start a conversation', 'ውይይት ይጀምሩ') },
      { key: 'footer.description', kind: 'textarea', label: 'Description', default: t('AI automation, strategic consulting, and modern web applications built for reliability and clarity.', 'ለአስተማማኝነት እና ግልጽነት የተገነቡ AI አውቶሜሽን፣ ስትራቴጂካዊ አማካሪነት እና ዘመናዊ የድር መተግበሪያዎች።') },
      { key: 'footer.company', kind: 'text', label: 'Column heading: company', default: t('Company', 'ድርጅት') },
      { key: 'footer.services', kind: 'text', label: 'Column heading: services', default: t('Services', 'አገልግሎቶች') },
      { key: 'footer.contact', kind: 'text', label: 'Column heading: contact', default: t('Direct Contact', 'ቀጥታ ግንኙነት') },
      { key: 'footer.rights', kind: 'text', label: 'Copyright line', hint: 'The year is added automatically in front of this text.', default: t('BROOK AI. All rights reserved.', 'ብሩክ AI። መብቱ በሕግ የተጠበቀ ነው።') },
      { key: 'footer.privacy', kind: 'text', label: 'Privacy link', default: t('Privacy policy', 'የግላዊነት ፖሊሲ') },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy policy',
    description: 'The full text of the privacy page. Use {email} and {address} to insert your current contact details.',
    path: '/privacy',
    fields: [
      { key: 'privacy.title', kind: 'text', label: 'Page title', default: t('Privacy Policy', 'የግላዊነት ፖሊሲ') },
      { key: 'privacy.subtitle', kind: 'textarea', label: 'Page introduction', default: t('How we collect, use, and protect your information at BROOK AI.', 'በብሩክ AI መረጃዎን እንዴት እንደምንሰበስብ፣ እንደምንጠቀም እና እንደምንጠብቅ።') },
      { key: 'privacy.updated', kind: 'text', label: '“Last updated” line', hint: 'Update this whenever you change the policy.', default: t('Last updated: December 22, 2024', 'ለመጨረሻ ጊዜ የተሻሻለው፡ ታህሳስ 13 ቀን 2017 ዓ.ም') },
      {
        key: 'privacy.sections',
        kind: 'list',
        label: 'Sections',
        itemLabel: 'Section',
        fields: [
          { key: 'title', label: 'Heading', bilingual: true },
          { key: 'body', label: 'Text', bilingual: true, multiline: true },
        ],
        default: [
          { title: t('1. Information We Collect', '1. የምንሰበስበው መረጃ'), body: t('We collect information you provide directly to us, such as when you create an account, request a consultation, or contact us for support. This may include your name, email address, phone number, and business details.', 'እንደ አካውንት ሲፈጥሩ፣ የምክክር ጥያቄ ሲያቀርቡ ወይም ለድጋፍ ሲያገኙን በቀጥታ የሚሰጡንን መረጃዎች እንሰበስባለን። ይህም ስምዎን፣ የኢሜይል አድራሻዎን፣ ስልክ ቁጥርዎን እና የንግድ ዝርዝሮችን ሊያካትት ይችላል።') },
          { title: t('2. How We Use Your Information', '2. መረጃዎን እንዴት እንደምንጠቀምበት'), body: t('We use the information we collect to provide, maintain, and improve our services, communicate with you, and personalize your experience. This includes using AI to analyze data patterns for better service delivery.', 'የምንሰበስበውን መረጃ አገልግሎቶቻችንን ለማቅረብ፣ ለመጠገን እና ለማሻሻል፣ ከእርስዎ ጋር ለመገናኘት እና ተሞክሮዎን ለግል ለማበጀት እንጠቀምበታለን። ይህም ለተሻለ አገልግሎት አሰጣጥ የውሂብ ቅጦችን ለመተንተን AI መጠቀምን ያካትታል።') },
          { title: t('3. Information Sharing', '3. መረጃ ማጋራት'), body: t('We do not share your personal information with third parties except as described in this policy, such as with your consent or for legal requirements. We may share anonymous, aggregated data for research and analytics.', 'ከእርስዎ ፈቃድ ጋር ወይም ለህጋዊ መስፈርቶች ካልሆነ በስተቀር በዚህ ፖሊሲ ውስጥ ከተገለጸው ውጭ የግል መረጃዎን ለሶስተኛ ወገኖች አናጋራም። ለማንነታቸው ያልተገለጡ፣ የተደመሩ መረጃዎችን ለምርምር እና ለትንታኔ እናጋራ ይሆናል።') },
          { title: t('4. Data Security', '4. የውሂብ ደህንነት'), body: t('We implement industry-standard security measures to protect your data from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.', 'መረጃዎን ካልተፈቀደለት መዳረሻ፣ ለውጥ፣ መገለጽ ወይም ጥፋት ለመጠበቅ የኢንዱስትሪ ደረጃውን የጠበቀ የደህንነት እርምጃዎችን እንተገብራለን። ሆኖም በኢንተርኔት ላይ ምንም ዓይነት የማስተላለፊያ ዘዴ 100% ደህንነቱ የተጠበቀ አይደለም።') },
          { title: t('5. Your Rights', '5. የእርስዎ መብቶች'), body: t('You have the right to access, update, or delete your personal information. You can manage your communication preferences and opt-out of certain data collection practices through your account settings.', 'የግል መረጃዎን የማግኘት፣ የማዘመን ወይም የመሰረዝ መብት አልዎት። የግንኙነት ምርጫዎችዎን ማስተዳደር እና በአካውንት ቅንብሮችዎ በኩል ከንግድ ውጭ የሆኑ የተወሰኑ የውሂብ አሰባሰብ ልምዶችን ማቆም ይችላሉ።') },
          { title: t('6. Contact Us', '6. ያግኙን'), body: t('If you have any questions about this Privacy Policy, please contact us at {email} or visit our office at {address}.', 'ስለዚህ የግላዊነት ፖሊሲ ማንኛውም ጥያቄ ካለዎት እባክዎን በ {email} ያግኙን ወይም በ {address} ቢሮአችንን ይጎብኙ።') },
        ],
      },
    ],
  },
];

/** Fallback contact details used inside privacy text before the database answers. */
export const STATIC_CONTACT = contactInfo;

export const ALL_DEFS: EditableDef[] = EDITABLE_GROUPS.flatMap((g) => g.fields);
export const DEF_BY_KEY: Record<string, EditableDef> = Object.fromEntries(ALL_DEFS.map((d) => [d.key, d]));
