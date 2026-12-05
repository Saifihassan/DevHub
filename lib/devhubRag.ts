import { ALL_TEMPLATES, AGENCY_STATS, HOW_IT_WORKS_STEPS } from '@/data/showcaseTemplates';
import { AGENCY_PROJECTS, AGENCY_SERVICES_ITEMS } from '@/data/agencyShowcase';

export interface KnowledgeChunk {
  id: string;
  title: string;
  category: 'Company' | 'Process' | 'Service' | 'Client Project' | 'Template';
  url?: string;
  tags: string[];
  content: string;
}

const COMPANY_CHUNKS: KnowledgeChunk[] = [
  {
    id: 'company-overview',
    title: 'About Dev Hub & Founders',
    category: 'Company',
    url: '/',
    tags: [
      'devhub',
      'dev hub',
      'company',
      'about',
      'founders',
      'hassan',
      'shariq',
      'ownership',
      'ip',
      'services',
      'crm',
      'voice',
      'assistant',
      'card',
    ],
    content: [
      'Dev Hub (Engineering The Future) is a digital engineering studio founded by Hassan & Shariq.',
      'Website: https://devvhubb.vercel.app | Official Email: admindevvhubb@gmail.com | Phone & WhatsApp: +91 63950 92413 | Alternate Phone: +91 95682 40334.',
      'Core offerings: Web Services (E-Commerce stores & local business websites), Personal Management Systems, Personal Software, CRM & Agentic Systems, Voice Agents, and Custom AI Chatbots / RAG Knowledge Bases.',
      'Key promises: 48-hour launch turnaround for ready-made designs, 100% client ownership of domain, source code, and payment gateways with zero lock-in, and direct founder support via WhatsApp (+91 63950 92413) or +91 95682 40334.',
    ].join(' '),
  },
  {
    id: 'company-contact-booking',
    title: 'Direct Contact, WhatsApp & Appointment Booking',
    category: 'Company',
    url: '/#agency-consultation',
    tags: [
      'contact',
      'whatsapp',
      'phone',
      'number',
      'call',
      'email',
      'book',
      'appointment',
      'meeting',
      'consultation',
      'schedule',
      'quote',
      'reach',
    ],
    content: [
      'Clients can book a free 15-minute consultation or project appointment directly through Mira AI chat, the consultation form on any page, or WhatsApp.',
      'WhatsApp & Call Desk: +91 63950 92413 (https://wa.me/916395092413) and +91 95682 40334.',
      'Official Inquiry Email: admindevvhubb@gmail.com.',
      'Operating hours: Daily availability (Monday to Sunday). Turnaround time: 48 hours from selecting a design and sharing business details.',
    ].join(' '),
  },
  {
    id: 'company-pricing-summary',
    title: 'Pricing Packages & What Is Included',
    category: 'Process',
    url: '/templates',
    tags: [
      'price',
      'pricing',
      'cost',
      'budget',
      'starter',
      'pro',
      'enterprise',
      'rates',
      'charges',
      'how much',
      'package',
      'plan',
    ],
    content: [
      'Dev Hub offers three clear project tiers across its 6 curated flagship designs: Starter (from $199–$359 depending on niche, ideal for fast single-brand launch), Pro (custom branding, multi-page catalog, WhatsApp/booking integration, SEO schema, typically $399–$699), and Enterprise (custom integrations, multi-location, or dedicated AI workflows, typically $799–$1,399).',
      'Custom quotes are tailored to your business needs in INR or USD after a quick 15-minute consultation with Hassan & Shariq.',
      'Every launch includes mobile-responsive layout, fast page load, inquiry routing to your email/WhatsApp, and 100% ownership handover.',
    ].join(' '),
  },
  {
    id: 'company-workflow',
    title: 'How Dev Hub Works (3 Simple Steps)',
    category: 'Process',
    url: '/#how-we-work',
    tags: [
      'how',
      'work',
      'works',
      'process',
      'step',
      'steps',
      'timeline',
      '48',
      'hours',
      'launch',
      'start',
    ],
    content: [
      HOW_IT_WORKS_STEPS.map(
        (s) => `Step ${s.step} (${s.title} - ${s.subtitle}): ${s.description}`
      ).join(' '),
      'Studio metrics:',
      AGENCY_STATS.map((st) => `${st.value} ${st.label} (${st.sub})`).join(', '),
    ].join(' '),
  },
];

let cachedCorpus: KnowledgeChunk[] | null = null;

export function getDevHubKnowledgeCorpus(): KnowledgeChunk[] {
  if (cachedCorpus) return cachedCorpus;

  const serviceChunks: KnowledgeChunk[] = AGENCY_SERVICES_ITEMS.map((svc) => ({
    id: `service-${svc.id}`,
    title: svc.name,
    category: 'Service',
    url: svc.liveUrl,
    tags: [
      'service',
      svc.targetCategory,
      svc.badge.toLowerCase(),
      ...svc.name.toLowerCase().split(/\s+/),
      ...svc.industryTag.toLowerCase().split(/\s+/),
    ],
    content: `${svc.name} (${svc.industryTag} | ${svc.badge}): ${svc.headline}. ${svc.description}`,
  }));

  const projectChunks: KnowledgeChunk[] = AGENCY_PROJECTS.map((proj) => ({
    id: `project-${proj.id}`,
    title: `${proj.name} (${proj.clientName})`,
    category: 'Client Project',
    url: proj.liveUrl,
    tags: [
      'project',
      'client',
      'portfolio',
      'case study',
      'live',
      ...proj.name.toLowerCase().split(/\s+/),
      ...proj.industryTag.toLowerCase().split(/\s+/),
      ...proj.techStack.map((t) => t.toLowerCase()),
    ],
    content: `Client Project: ${proj.name} built for ${proj.clientName} (${proj.industryTag}, delivered in ${proj.turnaround}). ${proj.headline}. ${proj.description} Results: ${proj.metrics.join(
      ', '
    )}. Live URL: ${proj.liveUrl}.`,
  }));

  const templateChunks: KnowledgeChunk[] = ALL_TEMPLATES.map((t) => ({
    id: `template-${t.id}`,
    title: t.name,
    category: 'Template',
    url: t.liveUrl,
    tags: [
      'template',
      'design',
      'demo',
      t.category,
      t.categoryLabel.toLowerCase(),
      t.subCategory.toLowerCase(),
      ...t.name.toLowerCase().split(/\s+/),
      ...t.industryTag.toLowerCase().split(/\s+/),
      ...t.features.join(' ').toLowerCase().split(/\s+/),
    ],
    content: `${t.name} [${t.categoryLabel} / ${t.industryTag}]: ${t.headline}. ${t.description} Key features: ${t.features.join(
      ', '
    )}. Turnaround: ${t.turnaroundDays} days. Packages: Starter $${t.pricing.starter}, Pro $${
      t.pricing.pro
    }, Enterprise $${t.pricing.enterprise}. Live demo path: ${t.liveUrl}.`,
  }));

  cachedCorpus = [
    ...COMPANY_CHUNKS,
    ...serviceChunks,
    ...projectChunks,
    ...templateChunks,
  ];
  return cachedCorpus;
}

const SYNONYM_MAP: Record<string, string[]> = {
  shop: ['ecom', 'store', 'ecommerce', 'cart', 'checkout'],
  store: ['ecom', 'ecommerce', 'shop', 'catalog'],
  ecommerce: ['ecom', 'store', 'shop'],
  dukaan: ['local', 'store', 'shop'],
  restaurant: ['hospitality', 'dining', 'qr', 'menu', 'food', 'tablepulse'],
  cafe: ['coffee', 'bakery', 'brunch', 'qr'],
  menu: ['qr', 'restaurant', 'cafe', 'bar'],
  salon: ['barber', 'hair', 'beauty', 'booking', 'local'],
  clinic: ['booking', 'voice', 'appointment', 'local'],
  doctor: ['clinic', 'booking', 'appointment'],
  ai: ['chatbot', 'agent', 'rag', 'voice', 'assistant', 'automation'],
  bot: ['ai', 'chatbot', 'assistant', 'voice'],
  chatbot: ['ai', 'bot', 'whatsapp', 'widget'],
  price: ['pricing', 'cost', 'starter', 'pro', 'package'],
  cost: ['pricing', 'price', 'starter', 'pro', 'package'],
  kitna: ['pricing', 'price', 'cost'],
  book: ['appointment', 'consultation', 'schedule', 'call'],
  appointment: ['book', 'consultation', 'schedule', 'call', 'whatsapp'],
  contact: ['whatsapp', 'phone', 'email', 'founders', 'hassan', 'shariq'],
  whatsapp: ['contact', 'phone', '6395092413'],
  project: ['portfolio', 'client', 'live'],
  work: ['process', 'steps', 'portfolio', 'project'],
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);
}

export function retrieveDevHubContext(query: string, topK = 6): KnowledgeChunk[] {
  const corpus = getDevHubKnowledgeCorpus();
  const baseTokens = tokenize(query);

  const expandedTokens = new Set<string>(baseTokens);
  for (const tok of baseTokens) {
    const syns = SYNONYM_MAP[tok];
    if (syns) {
      syns.forEach((s) => expandedTokens.add(s));
    }
  }

  const lowerQuery = query.toLowerCase();

  const scored = corpus.map((chunk) => {
    let score = 0;
    const titleLower = chunk.title.toLowerCase();
    const contentLower = chunk.content.toLowerCase();

    if (chunk.id === 'company-overview') score += 1.5;
    if (chunk.id === 'company-contact-booking') score += 1.2;

    if (lowerQuery.length > 3 && titleLower.includes(lowerQuery)) {
      score += 12;
    }

    for (const tok of expandedTokens) {
      const weight = baseTokens.includes(tok) ? 2.5 : 1.2;
      if (titleLower.includes(tok)) score += 3.0 * weight;
      if (chunk.tags.some((tag) => tag.includes(tok))) score += 2.0 * weight;
      if (contentLower.includes(tok)) score += 1.0 * weight;
    }

    // Prioritize high-level overview chunks for general questions
    if (chunk.category === 'Company' || chunk.category === 'Process') {
      score += 1.4;
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK).map((s) => s.chunk);
}

export function detectIntents(query: string) {
  const q = query.toLowerCase();
  const wantsBooking =
    /\b(book|appointment|schedule|meeting|consult|consultation|call me|reserve|slot)\b/.test(q);
  const wantsContact =
    /\b(contact|whatsapp|phone|number|call|email|founder|hassan|shariq|reach|address)\b/.test(q);
  return { wantsBooking, wantsContact };
}

export function buildLocalRagReply(query: string, chunks: KnowledgeChunk[]): string {
  const q = query.toLowerCase();
  const { wantsBooking, wantsContact } = detectIntents(query);

  if (wantsBooking) {
    return (
      'I can book your free 15-minute Dev Hub consultation right here. Please fill in the quick appointment form below with your name, WhatsApp/phone number, and preferred date & time — we send it straight to admindevvhubb@gmail.com.\n\n' +
      'Prefer messaging right away? You can also tap the WhatsApp button below (+91 63950 92413) to talk directly with founders Hassan & Shariq.'
    );
  }

  if (wantsContact) {
    return (
      'Here are our direct Dev Hub studio details:\n' +
      '- Phone & WhatsApp: +91 63950 92413\n' +
      '- Alternate Phone: +91 95682 40334\n' +
      '- Email: admindevvhubb@gmail.com\n' +
      '- Founders: Hassan & Shariq\n' +
      '- Turnaround: 48-hour launch for ready designs, with 100% ownership handed over to you.\n\n' +
      'Use the WhatsApp or Call buttons at the bottom of this window, or ask me to book an appointment anytime.'
    );
  }

  if (/\b(how|work|works|process|step|start|48)\b/.test(q)) {
    return (
      'Working with Dev Hub takes 3 simple steps:\n' +
      '1. Pick a layout from our 6 curated flagship templates (/templates) or share what your business needs.\n' +
      '2. Send your logo, photos, pricing, and contact details via inquiry or WhatsApp.\n' +
      '3. We customize, test, connect your domain, and launch within 48 hours with 100% source and domain ownership handed to you.\n\n' +
      'Would you like me to recommend designs for your business or book a quick call?'
    );
  }

  if (/\b(price|pricing|cost|budget|kitna|rate|charges|plan)\b/.test(q)) {
    return (
      'Our ready-made packages start at $199–$359 for Starter launches, $399–$699 for Pro setups (full branding, catalogs, WhatsApp & booking flows), and $799–$1,399 for Enterprise or custom AI systems.\n\n' +
      'Tell me what kind of business you run (e.g., clothing store, salon, restaurant, clinic, or AI bot) and I will point you to exact demos, or we can book a free call for an exact INR/USD quote.'
    );
  }

  const wantsProjects = /\b(project|projects|portfolio|case study|client work|built)\b/.test(q);
  const topTemplates = chunks.filter((c) => c.category === 'Template').slice(0, 3);
  const topProjects = chunks.filter((c) => c.category === 'Client Project').slice(0, 5);

  if (wantsProjects) {
    const projectList =
      topProjects.length > 0
        ? topProjects.map((p) => `- ${p.title}: ${p.url || '/projects'}`)
        : AGENCY_PROJECTS.map((p) => `- ${p.name} (${p.clientName}): ${p.liveUrl}`);
    return (
      `I am Mira from Dev Hub. Here are our live client websites built for real businesses:\n\n` +
      projectList.join('\n') +
      `\n\nView all full case studies at /projects, or ask me to book a call with Hassan & Shariq.`
    );
  }

  if (topTemplates.length > 0) {
    const lines = topTemplates.map(
      (t) => `- ${t.title} (${t.url || '/templates'}): ${t.content.split('. ')[0]}`
    );
    return (
      `I am Mira, Dev Hub's studio assistant. Based on your question, here are matching solutions from our catalog:\n\n` +
      lines.join('\n') +
      `\n\nAll layouts launch on your domain in 48 hours with full ownership. Want to preview more in /templates, or should I open the appointment booking form?`
    );
  }

  if (topProjects.length > 0) {
    const lines = topProjects.map((p) => `- ${p.title}: ${p.url || '/projects'}`);
    return (
      `I am Mira from Dev Hub. Here are relevant client launches we built:\n\n` +
      lines.join('\n') +
      `\n\nYou can also chat directly with Hassan & Shariq on WhatsApp (+91 63950 92413) or ask me to book a call.`
    );
  }

  return (
    'Hi, I am Mira, the AI assistant for Dev Hub (founded by Hassan & Shariq).\n\n' +
    'I can help you:\n' +
    '- Understand how our 48-hour website, store, QR menu, or AI builds work\n' +
    '- Explore our 6 curated flagship designs and 5 live client websites\n' +
    '- Book a free consultation call right here or connect via WhatsApp (+91 63950 92413)\n\n' +
    'What type of business or website are you looking to build?'
  );
}
