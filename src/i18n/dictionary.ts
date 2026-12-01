export type Lang = 'en' | 'ar';

export interface ServiceItem {
  id: string;
  key: 'web' | 'branding' | 'design' | 'social' | 'seo' | 'analysis';
  badgeNumber: string;
  badgeTag: string;
  title: string;
  tagline: string;
  deliverables: string[];
  outcome: string;
  triChip?: string[];
}

export interface WorkProject {
  id: string;
  title: string;
  category: string;
  market: string;
  year: string;
  metric: string;
  summary: string;
  servicesUsed: string[];
  featuredPhoto?: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  summary: string;
  detail: string;
}

export interface DictionaryContent {
  meta: {
    brandName: string;
    brandArabic: string;
    seoTitle: string;
    seoDescription: string;
  };
  loader: {
    label: string;
    skip: string;
  };
  cursor: {
    view: string;
    drag: string;
    chat: string;
    scroll: string;
  };
  whatsapp: {
    floatingLabel: string;
    copyButton: string;
    copied: string;
    directBadge: string;
  };
  editorialStickers: {
    est: string;
    origin: string;
    craft: string;
    version: string;
    issue: string;
    madeForGulf: string;
    booking: string;
  };
  nav: {
    links: { id: string; label: string }[];
    cta: string;
    langToggleLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  hook: {
    issueLabel: string;
    citiesLabel: string;
    yearLabel: string;
    stickerLabel: string;
    handwrittenNote: string;
    headlineLines: string[];
    highlightWord: string;
    primaryCta: string;
    secondaryCta: string;
    scrollLabel: string;
    skipLabel: string;
  };
  hero: {
    topLeftLabel: string;
    topRightLabel: string;
    bottomScroll: string;
    headlineLines: string[];
    highlightWord: string;
    rotatingWords: string[];
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
  };
  marquee: {
    englishItems: string[];
    arabicItems: string[];
  };
  meaning: {
    label: string;
    headlineLines: string[];
    highlightWord: string;
    body: string;
    cardCaption: string;
    cardTag: string;
  };
  manifesto: {
    sectionLabel: string;
    segments: { text: string; highlight?: boolean }[];
    counters: { value: string; label: string }[];
  };
  services: {
    title: string;
    subtitle: string;
    askAbout: string;
    items: ServiceItem[];
  };
  ecosystem: {
    label: string;
    headlineLines: string[];
    subtext: string;
    nodes: { id: string; short: string; title: string; role: string }[];
  };
  logoStory: {
    label: string;
    headlineLines: string[];
    subtext: string;
    callouts: { id: string; title: string; detail: string }[];
    paletteTitle: string;
    paletteSubtitle: string;
    paletteNames: string[];
  };
  results: {
    label: string;
    title: string;
    // Placeholder benchmark disclaimer — replace with verified numbers
    note: string;
    items: { value: string; suffix: string; label: string; tag: string }[];
  };
  work: {
    label: string;
    title: string;
    viewLabel: string;
    closeLabel: string;
    startSimilar: string;
    dragHint: string;
    // Placeholder sample case study projects — replace before launch
    projects: WorkProject[];
  };
  process: {
    label: string;
    title: string;
    steps: ProcessStep[];
  };
  statement: {
    label: string;
    lines: string[];
    caption: string;
  };
  cta: {
    titleLines: string[];
    subtitle: string;
    whatsappPillLabel: string;
    emailPillLabel: string;
    arrowLabel: string;
  };
  footer: {
    whatsappLabel: string;
    emailLabel: string;
    backToTop: string;
    closingLine: string;
    rights: string;
    privacyLink: string;
    privacyTitle: string;
    privacyBody: string[];
    positioningLine: string;
    cities: { name: string; tz: string }[];
  };
}

export const DICTIONARY: Record<Lang, DictionaryContent> = {
  en: {
    meta: {
      brandName: 'MAKSAB DIGITAL SERVICES',
      brandArabic: 'مكسب دجتال سرفس',
      seoTitle: 'MAKSAB Digital Services | Full Digital Agency for the Gulf',
      seoDescription:
        'MAKSAB Digital Services: integrated web development, branding, graphic design & video, social media, SEO/AEO/GEO, and business analysis for the Gulf market.',
    },
    loader: {
      label: 'MAKSAB DIGITAL SERVICES',
      skip: 'SKIP',
    },
    cursor: {
      view: 'VIEW',
      drag: 'DRAG',
      chat: 'CHAT',
      scroll: 'SCROLL',
    },
    whatsapp: {
      floatingLabel: 'Chat on WhatsApp',
      copyButton: 'Copy',
      copied: 'Copied',
      directBadge: 'WhatsApp',
    },
    editorialStickers: {
      est: '[2026]',
      origin: '(GCC)',
      craft: 'GIVE IT ROOM TO WIN',
      version: '[V1.0]',
      issue: 'ISSUE 01',
      madeForGulf: 'MADE FOR THE GULF',
      booking: 'Currently booking: Q1 2027',
    },
    nav: {
      links: [
        { id: 'services', label: 'Services' },
        { id: 'process', label: 'Process' },
        { id: 'about', label: 'About' },
        { id: 'contact', label: 'Contact' },
      ],
      cta: "Let's Talk",
      langToggleLabel: 'Switch to Arabic',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hook: {
      issueLabel: 'ISSUE 01',
      citiesLabel: '(RIYADH · DUBAI · DOHA)',
      yearLabel: '[2026]',
      stickerLabel: 'MADE FOR THE GULF',
      handwrittenNote: 'we profit, you grow',
      headlineLines: ["WE DON'T POST.", 'WE PROFIT.'],
      highlightWord: 'PROFIT.',
      primaryCta: 'Start Your Win',
      secondaryCta: 'See the Services',
      scrollLabel: 'SCROLL ↓',
      skipLabel: 'SKIP',
    },
    hero: {
      topLeftLabel: '(RIYADH · DUBAI · DOHA)',
      topRightLabel: 'ISSUE 01 · [2026]',
      bottomScroll: 'SCROLL ↓',
      headlineLines: ['WE BUILD BRANDS', 'THAT PAY.'],
      highlightWord: 'PAY.',
      rotatingWords: [
        'We design.',
        'We develop.',
        'We create.',
        'We market.',
        'We rank.',
        'We solve.',
        'We grow.',
      ],
      subtext:
        'Web, branding, content, social media, search visibility and business analysis. Six services, one connected system built to return revenue across the Gulf.',
      primaryCta: 'Start Your Win',
      secondaryCta: 'See the Services',
    },
    marquee: {
      englishItems: [
        'WEB',
        'BRANDING',
        'DESIGN',
        'VIDEO',
        'SOCIAL',
        'SEO',
        'AEO',
        'GEO',
        'ANALYSIS',
      ],
      arabicItems: [
        'تطوير مواقع',
        'هوية بصرية',
        'تصميم',
        'مونتاج',
        'سوشيال ميديا',
        'سيو',
        'تحليل أعمال',
        'حلول تقنية',
      ],
    },
    meaning: {
      label: '[002] · BRAND MEANING',
      headlineLines: ['MAKSAB', 'MEANS WIN.'],
      highlightWord: 'WIN.',
      body: "In Arabic, 'maksab' means gain. In our practice, it means every riyal, dirham and dinar you spend returns with weight.",
      cardCaption: 'Saudi ambition meets sharp digital discipline.',
      cardTag: 'MADE FOR THE GULF',
    },
    manifesto: {
      sectionLabel: '[003] · ONE INTEGRATED SYSTEM',
      segments: [
        { text: 'We do not sell a stack of disconnected retainers. We work as a ' },
        { text: 'FULL digital services', highlight: true },
        { text: ' studio building ' },
        { text: 'one connected system', highlight: true },
        { text: ' that sharpens your identity, speed, and search reach to deliver ' },
        { text: 'measurable business returns.', highlight: true },
      ],
      counters: [
        { value: '6', label: 'Disciplines' },
        { value: '1', label: 'System' },
        { value: 'GCC', label: 'Focus' },
      ],
    },
    services: {
      title: 'SERVICES',
      subtitle: 'Six connected disciplines structured under one roof.',
      askAbout: 'Ask on WhatsApp',
      items: [
        {
          id: '[001]',
          key: 'web',
          badgeNumber: '01',
          badgeTag: 'WEB',
          title: 'Web Development',
          tagline: 'Fast sites engineered to load quickly and turn visits into leads.',
          deliverables: [
            'Bilingual RTL/LTR Engineering',
            'Landing Pages & E-Commerce Stores',
            'Clean Architecture & Speed Audits',
          ],
          outcome: 'Sites built to load quickly and convert traffic across desktop and phone.',
        },
        {
          id: '[002]',
          key: 'branding',
          badgeNumber: '02',
          badgeTag: 'BRAND',
          title: 'Branding & Visual Identity',
          tagline: 'Visual marks people recognize across every screen and print piece.',
          deliverables: [
            'Arabic & Latin Logo Systems',
            'Construction Grids & Brand Books',
            'Black, Off-White & Yellow Palette Rules',
          ],
          outcome: 'An unmistakable visual language ready for Gulf retail and enterprise.',
        },
        {
          id: '[003]',
          key: 'design',
          badgeNumber: '03',
          badgeTag: 'MEDIA',
          title: 'Graphic Design & Video Editing',
          tagline: 'Posters, campaign graphics and video cuts that stop the feed.',
          deliverables: [
            'Campaign Key Visuals & Print Posters',
            'Reels, Commercial Cuts & Motion',
            'Social Editorial Layouts',
          ],
          outcome: 'High-contrast graphics and crisp video edits built for fast retention.',
        },
        {
          id: '[004]',
          key: 'social',
          badgeNumber: '04',
          badgeTag: 'SOCIAL',
          title: 'Social Media Marketing',
          tagline: 'Turning daily reach across Gulf channels into qualified buyers.',
          deliverables: [
            'Editorial Content Calendars',
            'Paid Media & Funnel Execution',
            'Launch Campaigns Across the GCC',
          ],
          outcome: 'Consistent social direction backed by clear weekly revenue attribution.',
        },
        {
          id: '[005]',
          key: 'seo',
          badgeNumber: '05',
          badgeTag: 'SEARCH',
          title: 'SEO, AEO & GEO',
          tagline: 'Show up first in search results and direct answers.',
          deliverables: [
            'Search Engine Optimization (SEO)',
            'Answer Engine Optimization (AEO)',
            'Generative Citation Structure (GEO)',
          ],
          triChip: ['SEO', 'AEO', 'GEO'],
          outcome:
            'SEO ranks your pages. AEO structures direct answers. GEO gets your brand cited inside generative search.',
        },
        {
          id: '[006]',
          key: 'analysis',
          badgeNumber: '06',
          badgeTag: 'TECH',
          title: 'Business Analysis & Technical Solutions',
          tagline: 'We locate the real bottleneck, then build the right technical fix.',
          deliverables: [
            'Operations & Funnel Diagnostics',
            'Custom Software & API Bridges',
            'Decision-Ready Revenue Reporting',
          ],
          outcome: 'We inspect how your business loses money and engineer the fix cleanly.',
        },
      ],
    },
    ecosystem: {
      label: '[004] · ONE SYSTEM',
      headlineLines: ['NOT 6 SERVICES.', 'ONE SYSTEM.'],
      subtext:
        'Your website, identity, video, social media, search rank and technical data feed each other weekly.',
      nodes: [
        { id: '01', short: 'WEB', title: 'Web Development', role: 'Turns attention into inquiries' },
        { id: '02', short: 'BRANDING', title: 'Branding & Visual Identity', role: 'Recognized at first glance' },
        { id: '03', short: 'DESIGN & VIDEO', title: 'Graphic Design & Video', role: 'Stops the feed' },
        { id: '04', short: 'SOCIAL', title: 'Social Media Marketing', role: 'Builds steady demand' },
        { id: '05', short: 'SEO / AEO / GEO', title: 'SEO, AEO & GEO', role: 'Captures search & answers' },
        { id: '06', short: 'ANALYSIS & TECH', title: 'Business Analysis & Tech', role: 'Removes growth bottlenecks' },
      ],
    },
    logoStory: {
      label: '[005] · BRAND MARK ANATOMY',
      headlineLines: ['THREE PEAKS.', 'ONE DIRECTION. UP.'],
      subtext:
        'Sharp 45-degree cuts for decisive work. Rounded exterior corners for human warmth.',
      callouts: [
        { id: '01', title: 'PEAK', detail: 'Two diagonal climbs built straight into the geometry.' },
        { id: '02', title: 'SLASH', detail: 'Clean 45-degree cuts signaling clarity and pace.' },
        { id: '03', title: 'ROUNDED CUT', detail: 'Measured exterior radii keeping the mark approachable.' },
      ],
      paletteTitle: 'BLACK. WHITE. YELLOW.',
      paletteSubtitle: 'Three colors. Zero filler.',
      paletteNames: ['#000000 · OBSIDIAN', '#EDEBE5 · OFF-WHITE', '#FFDD00 · MAKSAB YELLOW'],
    },
    results: {
      label: '[006] · BENCHMARKS',
      title: 'GROWTH, NO FILTER.',
      note: 'Placeholder target benchmarks · Replace with audited client reporting figures before production',
      items: [
        { value: '3.2', suffix: 'X', label: 'Target ROAS', tag: 'PLACEHOLDER · KPI 01' },
        { value: '+187', suffix: '%', label: 'Lead Lift', tag: 'PLACEHOLDER · KPI 02' },
        { value: '50', suffix: '+', label: 'Campaign Sprints', tag: 'PLACEHOLDER · KPI 03' },
        { value: '6', suffix: '', label: 'GCC Markets', tag: 'SA · AE · QA · KW · BH · OM' },
      ],
    },
    work: {
      label: '[007] · SELECTED WORK',
      title: 'SELECTED WORK',
      viewLabel: 'VIEW',
      closeLabel: 'Close',
      startSimilar: 'Discuss on WhatsApp',
      dragHint: 'DRAG OR SCROLL',
      // Placeholder sample case study entries
      projects: [
        {
          id: 'gulf-ventures',
          title: 'GULF VENTURES',
          category: 'Identity · Web Platform · Analysis',
          market: 'Riyadh, KSA (Placeholder)',
          year: '2026',
          metric: '+210% Inquiries (Sample)',
          summary:
            'Rebuilt a Riyadh capital group from static brochures into a bilingual deal-flow site with sharp visual discipline.',
          servicesUsed: ['Web Development', 'Branding & Visual Identity', 'Business Analysis & Technical Solutions'],
          featuredPhoto: '/assets/aistudio/image_178ece5a.png',
        },
        {
          id: 'al-majid-tech',
          title: 'AL-MAJID TECH',
          category: 'Identity · Video · Search Visibility',
          market: 'Dubai, UAE (Placeholder)',
          year: '2026',
          metric: '3.4X Pipeline (Sample)',
          summary:
            'Aligned identity rules, commercial product films, and SEO/AEO/GEO landing structure across Dubai and Abu Dhabi.',
          servicesUsed: ['Branding & Visual Identity', 'Graphic Design & Video Editing', 'SEO, AEO & GEO'],
        },
        {
          id: 'saudi-fashion-week',
          title: 'SAUDI FASHION WEEK',
          category: 'Design · Video · Social Engine',
          market: 'Riyadh, KSA (Placeholder)',
          year: '2025',
          metric: '14M+ Reach (Sample)',
          summary:
            'Fast runway edits, bold printed-poster layouts, and daily social publishing across six Gulf cities.',
          servicesUsed: ['Graphic Design & Video Editing', 'Social Media Marketing', 'Web Development'],
        },
        {
          id: 'noor-retail',
          title: 'NOOR RETAIL',
          category: 'Commerce · Search · Analysis',
          market: 'Doha & Kuwait (Placeholder)',
          year: '2025',
          metric: '+64% Checkout (Sample)',
          summary:
            'Identified checkout drop-offs through technical analysis, rebuilt a fast RTL storefront, and secured local search demand.',
          servicesUsed: ['Web Development', 'SEO, AEO & GEO', 'Business Analysis & Technical Solutions'],
        },
      ],
    },
    process: {
      label: '[008] · HOW WE WORK',
      title: 'PROCESS',
      steps: [
        {
          num: '01',
          title: 'DISCOVER',
          summary: 'Inspect speed, brand recall, search placement, and revenue leaks.',
          detail: 'We audit code speed, visual consistency, content output, and funnel drop-offs before touching a pixel.',
        },
        {
          num: '02',
          title: 'STRATEGIZE',
          summary: 'One connected blueprint linking web, identity, content, and search.',
          detail: 'We align Arabic and English positioning, production formats, and concrete KPI targets for Gulf buyers.',
        },
        {
          num: '03',
          title: 'LAUNCH',
          summary: 'Ship web, identity, video, social, and search work together.',
          detail: 'Designers, engineers, editors, and analysts work as one unit with zero handoff friction.',
        },
        {
          num: '04',
          title: 'SCALE',
          summary: 'Turn live attribution and buyer behavior into weekly gains.',
          detail: 'Continuous business analysis sharpens spend so acquisition costs fall while revenue climbs.',
        },
      ],
    },
    statement: {
      label: '[009] · THE SIGNATURE',
      lines: ['GROW', 'LOUDER.'],
      caption: 'For brands across Riyadh, Dubai, and Doha that refuse to blend into the feed.',
    },
    cta: {
      titleLines: ['READY', 'TO WIN?'],
      subtitle: 'Message us on WhatsApp to book a scoped build or a full agency retainer.',
      whatsappPillLabel: 'Message on WhatsApp',
      emailPillLabel: 'Send Email',
      arrowLabel: 'Start project on WhatsApp',
    },
    footer: {
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Email',
      backToTop: 'Back to Top ↑',
      closingLine: 'GIVE IT ROOM TO WIN.',
      rights: '© 2026 MAKSAB DIGITAL SERVICES. All rights reserved.',
      privacyLink: 'Privacy',
      privacyTitle: 'Privacy',
      privacyBody: [
        'This page is published by MAKSAB Digital Services.',
        'The site has no accounts and does not set analytics cookies.',
        'A WhatsApp message is handled by WhatsApp. We use what you send only to reply about a project. We do not sell it.',
        'To ask about a message you already sent, use the WhatsApp number shown on this page.',
      ],
      positioningLine: 'Riyadh · Dubai · Doha · Kuwait · Manama · Muscat',
      cities: [
        { name: 'RIYADH', tz: 'Asia/Riyadh' },
        { name: 'DUBAI', tz: 'Asia/Dubai' },
        { name: 'DOHA', tz: 'Asia/Qatar' },
      ],
    },
  },
  ar: {
    meta: {
      brandName: 'مكسب دجتال سرفس',
      brandArabic: 'مكسب دجتال سرفس',
      seoTitle: 'مكسب دجتال سرفس | شركة خدمات رقمية متكاملة في الخليج',
      seoDescription:
        'مكسب دجتال سرفس: منظومة خدمات رقمية متكاملة تشمل تطوير المواقع، الهوية البصرية، التصميم والفيديو، السوشيال ميديا، SEO/AEO/GEO وتحليل الأعمال.',
    },
    loader: {
      label: 'مكسب دجتال سرفس',
      skip: 'تخطي',
    },
    cursor: {
      view: 'شاهد',
      drag: 'اسحب',
      chat: 'واتساب',
      scroll: 'مرر',
    },
    whatsapp: {
      floatingLabel: 'تواصل واتساب',
      copyButton: 'نسخ',
      copied: 'تم النسخ',
      directBadge: 'واتساب',
    },
    editorialStickers: {
      est: '[2026]',
      origin: '(الخليج)',
      craft: 'اترك له مساحة ليكسب',
      version: '[V1.0]',
      issue: 'العدد 01',
      madeForGulf: 'صُنع للسوق الخليجي',
      booking: 'متاح للحجز حالياً: الربع الأول 2027',
    },
    nav: {
      links: [
        { id: 'services', label: 'خدماتنا' },
        { id: 'process', label: 'منهجنا' },
        { id: 'about', label: 'من نحن' },
        { id: 'contact', label: 'تواصل' },
      ],
      cta: 'لنتحدث',
      langToggleLabel: 'Switch to English',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
    },
    hook: {
      issueLabel: 'العدد 01',
      citiesLabel: '(الرياض · دبي · الدوحة)',
      yearLabel: '[2026]',
      stickerLabel: 'صُنع للسوق الخليجي',
      handwrittenNote: 'نكسب معك',
      headlineLines: ['ما نكتفي بالنشر.', 'نحقق لك المكسب.'],
      highlightWord: 'المكسب.',
      primaryCta: 'ابدأ مكسبك',
      secondaryCta: 'شاهد الخدمات',
      scrollLabel: 'مرر للأسفل ↓',
      skipLabel: 'تخطي',
    },
    hero: {
      topLeftLabel: '(الرياض · دبي · الدوحة)',
      topRightLabel: 'العدد 01 · [2026]',
      bottomScroll: 'اسحب للأسفل ↓',
      headlineLines: ['نبني براندات', 'تحقق مكسب.'],
      highlightWord: 'مكسب.',
      rotatingWords: [
        'نصمم.',
        'نطوّر.',
        'نصنع.',
        'نسوّق.',
        'نتصدّر.',
        'نحل.',
        'ننمّي.',
      ],
      subtext:
        'مواقع، هوية، محتوى، سوشيال ميديا، ظهور في البحث وتحليل أعمال. ست خدمات، منظومة واحدة، لنتائج مالية ملموسة في الخليج.',
      primaryCta: 'ابدأ مكسبك',
      secondaryCta: 'شاهد الخدمات',
    },
    marquee: {
      englishItems: [
        'WEB',
        'BRANDING',
        'DESIGN',
        'VIDEO',
        'SOCIAL',
        'SEO',
        'AEO',
        'GEO',
        'ANALYSIS',
      ],
      arabicItems: [
        'تطوير مواقع',
        'هوية بصرية',
        'تصميم',
        'مونتاج',
        'سوشيال ميديا',
        'سيو',
        'تحليل أعمال',
        'حلول تقنية',
      ],
    },
    meaning: {
      label: '[002] · معنى الاسم',
      headlineLines: ['مكسب يعني', 'تكسب.'],
      highlightWord: 'تكسب.',
      body: 'في العربية، «مكسب» تعني الربح. وعندنا، تعني أن كل ريال ودرهم ودينار تصرفه يعود لك بقيمة أكبر.',
      cardCaption: 'طموح خليجي مع انضباط رقمي واضح.',
      cardTag: 'صُنع للسوق الخليجي',
    },
    manifesto: {
      sectionLabel: '[003] · المنظومة المتكاملة',
      segments: [
        { text: 'نحن لا نبيع خدمات متفرقة. نحن ' },
        { text: 'شركة خدمات رقمية متكاملة،', highlight: true },
        { text: ' نبني ' },
        { text: 'منظومة واحدة', highlight: true },
        { text: ' تربط الهوية بالموقع والمحتوى والبحث لتحقق ' },
        { text: 'عائداً فعلياً للبزنس.', highlight: true },
      ],
      counters: [
        { value: '6', label: 'تخصصات' },
        { value: '1', label: 'منظومة' },
        { value: 'GCC', label: 'تركيز خليجي' },
      ],
    },
    services: {
      title: 'خدماتنا',
      subtitle: 'ست خدمات مترابطة تعمل كفريق واحد.',
      askAbout: 'اسأل على واتساب',
      items: [
        {
          id: '[001]',
          key: 'web',
          badgeNumber: '01',
          badgeTag: 'WEB',
          title: 'تصميم وتطوير المواقع الإلكترونية',
          tagline: 'مواقع سريعة تفتح فوراً وتحوّل الزائر إلى عميل.',
          deliverables: [
            'برمجة ثنائية اللغة عربي وإنجليزي',
            'مواقع شركات ومتاجر وصفحات هبوط',
            'ضبط السرعة الكاملة وتجربة الجوال',
          ],
          outcome: 'مواقع تخدم البيع وتُبنى لتعمل بسلاسة على الجوال وسطح المكتب.',
        },
        {
          id: '[002]',
          key: 'branding',
          badgeNumber: '02',
          badgeTag: 'BRAND',
          title: 'بناء وتطوير الهوية البصرية للبراند',
          tagline: 'هوية يتعرّف عليها السوق من أول نظرة.',
          deliverables: [
            'تصميم الشعار العربي واللاتيني',
            'شبكات الهندسة ودليل الهوية البصرية',
            'نظام ألوان الأسود والأوف وايت والأصفر',
          ],
          outcome: 'لغة بصرية واضحة تثبت حضورك في السوق الخليجي.',
        },
        {
          id: '[003]',
          key: 'design',
          badgeNumber: '03',
          badgeTag: 'MEDIA',
          title: 'تصميم المحتوى البصري وإنتاج الفيديوهات',
          tagline: 'تصاميم ومقاطع فيديو توقف التمرير.',
          deliverables: [
            'بوسترات وحملات إعلانية حادة التباين',
            'مونتاج ريلز وإعلانات سريعة الإيقاع',
            'إخراج بصري لمنصات التواصل',
          ],
          outcome: 'أعمال بصرية وفيديوهات تحفظ رسالة البراند دون حشو.',
        },
        {
          id: '[004]',
          key: 'social',
          badgeNumber: '04',
          badgeTag: 'SOCIAL',
          title: 'التسويق وإدارة منصات التواصل الاجتماعي',
          tagline: 'نحوّل التفاعل اليومي إلى عملاء يشترون.',
          deliverables: [
            'خطط محتوى وتقويم نشر منظم',
            'حملات ممولة وقياس عائد المبيعات',
            'إدارة الإطلاقات في دول الخليج',
          ],
          outcome: 'حضور مستمر في المنصات مرتبط مباشرة بنمو الطلبات.',
        },
        {
          id: '[005]',
          key: 'seo',
          badgeNumber: '05',
          badgeTag: 'SEARCH',
          title: 'تحسين محركات البحث والإجابة والبحث التوليدي',
          tagline: 'كن البراند الذي يظهر أولاً والإجابة التي يحصل عليها الباحث.',
          deliverables: [
            'SEO لرفع ترتيبك في محركات البحث',
            'AEO لتصبح علامتك الإجابة المباشرة',
            'GEO لظهور علامتك في البحث التوليدي',
          ],
          triChip: ['SEO', 'AEO', 'GEO'],
          outcome:
            'SEO يرفع ترتيبك. AEO يجعلك الإجابة المباشرة. GEO يثبت اسمك في إجابات البحث التوليدي.',
        },
        {
          id: '[006]',
          key: 'analysis',
          badgeNumber: '06',
          badgeTag: 'TECH',
          title: 'تحليل الأعمال والحلول التقنية',
          tagline: 'نكتشف المشكلة الحقيقية في مسار العمل ثم نبني الحل المناسب.',
          deliverables: [
            'تشخيص مسارات البيع والتقنية',
            'بناء الأنظمة والربط البرمجي',
            'لوحات قياس واضحة للقرار',
          ],
          outcome: 'نراجع أين يضيع الوقت أو الدخل ونعالج الخلل بحل عملي مباشر.',
        },
      ],
    },
    ecosystem: {
      label: '[004] · منظومة واحدة',
      headlineLines: ['مو 6 خدمات.', 'منظومة واحدة.'],
      subtext:
        'موقعك وهويتك وفيديوهاتك وسوشيال ميديا وظهورك في البحث وبياناتك تغذّي بعضها أسبوعياً.',
      nodes: [
        { id: '01', short: 'المواقع', title: 'تطوير المواقع', role: 'تحوّل الزائر إلى طلب' },
        { id: '02', short: 'الهوية', title: 'الهوية البصرية', role: 'حضور يُعرف من نظرة' },
        { id: '03', short: 'التصميم والفيديو', title: 'التصميم والفيديو', role: 'توقف التمرير' },
        { id: '04', short: 'السوشيال', title: 'السوشيال ميديا', role: 'تبني طلباً مستمراً' },
        { id: '05', short: 'SEO / AEO / GEO', title: 'محركات البحث والإجابة', role: 'تلتقط البحث والإجابة' },
        { id: '06', short: 'التحليل والتقنية', title: 'تحليل الأعمال والحلول', role: 'تزيل اختناقات النمو' },
      ],
    },
    logoStory: {
      label: '[005] · هندسة الشعار',
      headlineLines: ['ثلاث قمم.', 'اتجاه واحد. للأعلى.'],
      subtext:
        'قصّات بزاوية ٤٥ درجة للوضوح، وحواف خارجية مدوّرة للبعد الإنساني.',
      callouts: [
        { id: '01', title: 'قمة', detail: 'صعود قطري صريح في صميم تكوين الشعار.' },
        { id: '02', title: 'قطع مائل', detail: 'زوايا ٤٥ درجة تمنح سرعة وحسماً بصرياً.' },
        { id: '03', title: 'زاوية مدوّرة', detail: 'انحناءات مدروسة تحفظ الدفء الإنساني.' },
      ],
      paletteTitle: 'أسود. أبيض. أصفر.',
      paletteSubtitle: 'ثلاثة ألوان. صفر حشو.',
      paletteNames: ['#000000 · أسود', '#EDEBE5 · أوف وايت', '#FFDD00 · أصفر مكسب'],
    },
    results: {
      label: '[006] · مؤشرات استرشادية',
      title: 'نمو بلا فلتر.',
      note: 'أرقام استرشادية كمثال · استبدلها ببيانات عملاء موثقة قبل الإطلاق',
      items: [
        { value: '3.2', suffix: 'X', label: 'عائد مستهدف', tag: 'مؤشر استرشادي · 01' },
        { value: '+187', suffix: '%', label: 'نمو الطلبات', tag: 'مؤشر استرشادي · 02' },
        { value: '50', suffix: '+', label: 'حملة متكاملة', tag: 'مؤشر استرشادي · 03' },
        { value: '6', suffix: '', label: 'أسواق خليجية', tag: 'SA · AE · QA · KW · BH · OM' },
      ],
    },
    work: {
      label: '[007] · أعمال مختارة',
      title: 'أعمال مختارة',
      viewLabel: 'شاهد',
      closeLabel: 'إغلاق',
      startSimilar: 'ناقش على واتساب',
      dragHint: 'اسحب للاستعراض',
      // Placeholder sample case study entries
      projects: [
        {
          id: 'gulf-ventures',
          title: 'GULF VENTURES',
          category: 'هوية · منصة ويب · تحليل',
          market: 'الرياض، السعودية (مثال)',
          year: '2026',
          metric: '+210% استفسارات (مثال)',
          summary:
            'تطوير منصة ثنائية اللغة لمجموعة استثمارية بالرياض مع هوية بصرية حادة ومسار تواصل واضح.',
          servicesUsed: ['تصميم وتطوير المواقع الإلكترونية', 'بناء الهوية البصرية للبراند', 'تحليل الأعمال والحلول التقنية'],
          featuredPhoto: '/assets/aistudio/image_178ece5a.png',
        },
        {
          id: 'al-majid-tech',
          title: 'AL-MAJID TECH',
          category: 'هوية · فيديو · ظهور في البحث',
          market: 'دبي، الإمارات (مثال)',
          year: '2026',
          metric: '3.4X نمو (مثال)',
          summary:
            'توحيد نظام الهوية وأفلام الإطلاق وبنية SEO وAEO وGEO لشركة تقنية في دبي وأبوظبي.',
          servicesUsed: ['بناء الهوية البصرية للبراند', 'تصميم المحتوى البصري وإنتاج الفيديوهات', 'تحسين محركات البحث والإجابة والبحث التوليدي'],
        },
        {
          id: 'saudi-fashion-week',
          title: 'SAUDI FASHION WEEK',
          category: 'تصميم · فيديو · سوشيال',
          market: 'الرياض، السعودية (مثال)',
          year: '2025',
          metric: '+14M وصول (مثال)',
          summary:
            'مونتاج سريع للعروض وتصاميم ملصقات عالية التباين مع نشر يومي عبر دول الخليج.',
          servicesUsed: ['تصميم المحتوى البصري وإنتاج الفيديوهات', 'التسويق وإدارة منصات التواصل الاجتماعي', 'تصميم وتطوير المواقع الإلكترونية'],
        },
        {
          id: 'noor-retail',
          title: 'NOOR RETAIL',
          category: 'متاجر · بحث · تحليل تقني',
          market: 'الدوحة والكويت (مثال)',
          year: '2025',
          metric: '+64% إتمام (مثال)',
          summary:
            'تشخيص أسباب تسرب الطلبات عبر تحليل الأعمال وبناء متجر عربي سريع يتصدر نتائج البحث.',
          servicesUsed: ['تصميم وتطوير المواقع الإلكترونية', 'تحسين محركات البحث والإجابة والبحث التوليدي', 'تحليل الأعمال والحلول التقنية'],
        },
      ],
    },
    process: {
      label: '[008] · كيف نعمل',
      title: 'منهجنا',
      steps: [
        {
          num: '01',
          title: 'اكتشف',
          summary: 'فحص سرعة الموقع وتماسك الهوية ومسار الطلبات.',
          detail: 'نراجع الأداء التقني والمحتوى وترتيب البحث بدقة قبل تعديل أي عنصر بصري.',
        },
        {
          num: '02',
          title: 'خطّط',
          summary: 'خطة موحدة تربط الموقع بالهوية والمحتوى والبحث.',
          detail: 'نحدد التموضع العربي والإنجليزي وأهداف القياس الواقعية لسوق الخليج.',
        },
        {
          num: '03',
          title: 'أطلق',
          summary: 'تنفيذ متزامن للموقع والهوية والفيديو والسوشيال والبحث.',
          detail: 'المصمم والمطور والمحرر ومحلل الأعمال يعملون ضمن مسار واحد بلا انقطاع.',
        },
        {
          num: '04',
          title: 'وسّع',
          summary: 'تحويل بيانات المبيعات الفعلية إلى تحسن أسبوعي مستمر.',
          detail: 'تحليل الأعمال المستمر يخفض تكلفة الاستحواذ ويرفع العائد الصافي.',
        },
      ],
    },
    statement: {
      label: '[009] · البصمة',
      lines: ['ازدهر', 'بصوت أعلى.'],
      caption: 'للعلامات التجارية في الرياض ودبي والدوحة التي ترفض التشابه.',
    },
    cta: {
      titleLines: ['جاهز', 'تكسب؟'],
      subtitle: 'راسلنا على واتساب لحجز بناء محدد أو تعاقد وكالة كامل.',
      whatsappPillLabel: 'تواصل واتساب',
      emailPillLabel: 'أرسل بريد إلكتروني',
      arrowLabel: 'ابدأ مشروعك على واتساب',
    },
    footer: {
      whatsappLabel: 'واتساب',
      emailLabel: 'البريد',
      backToTop: 'العودة للأعلى ↑',
      closingLine: 'اترك له مساحة ليكسب.',
      rights: '© 2026 مكسب دجتال سرفس. جميع الحقوق محفوظة.',
      privacyLink: 'الخصوصية',
      privacyTitle: 'الخصوصية',
      privacyBody: [
        'تنشر هذه الصفحة مكسب دجتال سرفس.',
        'لا توجد حسابات على الموقع، ولا نضع ملفات تعريف لتحليل الزيارات.',
        'رسالة واتساب تعالجها واتساب. نستخدم ما ترسله للرد على مشروعك فقط، ولا نبيعه.',
        'للسؤال عن رسالة أرسلتها، استخدم رقم واتساب الظاهر في هذه الصفحة.',
      ],
      positioningLine: 'الرياض · دبي · الدوحة · الكويت · المنامة · مسقط',
      cities: [
        { name: 'الرياض', tz: 'Asia/Riyadh' },
        { name: 'دبي', tz: 'Asia/Dubai' },
        { name: 'الدوحة', tz: 'Asia/Qatar' },
      ],
    },
  },
};
