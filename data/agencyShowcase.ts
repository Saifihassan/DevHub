export interface ServiceCarouselItem {
  id: string;
  name: string;
  headline: string;
  description: string;
  industryTag: string;
  badge: string;
  previewImage: string;
  targetCategory: 'ecom' | 'local' | 'software' | 'ai';
  liveUrl: string;
}

export interface ProjectShowcaseItem {
  id: string;
  name: string;
  headline: string;
  description: string;
  industryTag: string;
  badge: string;
  previewImage: string;
  liveUrl: string;
  clientName: string;
  turnaround: string;
  metrics: string[];
  techStack: string[];
}

export const AGENCY_SERVICES_ITEMS: ServiceCarouselItem[] = [
  {
    id: 'srv-ecom',
    name: 'Online Stores & D2C Brands',
    headline: 'High-Converting Storefronts with Fast 1-Click Checkout',
    description: 'Custom Next.js stores with instant cart drawer, multiple currencies, automatic tax setup, and direct WhatsApp or Stripe checkout.',
    industryTag: 'E-COMMERCE',
    badge: 'Popular',
    previewImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    targetCategory: 'ecom',
    liveUrl: '/templates?cat=ecom',
  },
  {
    id: 'srv-local',
    name: 'Local Business Websites',
    headline: 'Websites Built for Salons, Cafés, Gyms & Clinics',
    description: 'Mobile-first sites designed to rank on Google Maps, generate direct WhatsApp bookings, and show customer reviews.',
    industryTag: 'LOCAL BUSINESS',
    badge: '48h Launch',
    previewImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
    targetCategory: 'local',
    liveUrl: '/templates?cat=local',
  },
  {
    id: 'srv-qr',
    name: 'Restaurant QR Menus & Ordering',
    headline: 'Zero-App Digital Menus with Table Ordering & Kitchen Routing',
    description: 'Guests scan the table QR code to view live menus, add order instructions, split bills, and pay directly on their phone.',
    industryTag: 'RESTAURANTS',
    badge: 'Zero Commission',
    previewImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    targetCategory: 'software',
    liveUrl: '/templates?cat=software',
  },
  {
    id: 'srv-booking',
    name: 'Online Table & Appointment Booking',
    headline: 'Automated Booking for Salons, Restaurants & Clinics',
    description: 'Multi-zone table reservations and stylist chair appointment calendars with automatic reminders and zero double-booking.',
    industryTag: 'RESERVATIONS',
    badge: 'High Demand',
    previewImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    targetCategory: 'software',
    liveUrl: '/templates?cat=software',
  },
  {
    id: 'srv-ai-agents',
    name: 'Customer Support Chatbots',
    headline: '24/7 Website Chatbots Trained on Your Business FAQs',
    description: 'Custom chatbots embedded on your site that answer client questions, qualify leads, and book meetings around the clock.',
    industryTag: 'AI CHATBOTS',
    badge: 'Custom AI',
    previewImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    targetCategory: 'ai',
    liveUrl: '/templates?cat=ai',
  },
  {
    id: 'srv-voice',
    name: 'AI Phone Voice Assistants',
    headline: 'Automated Voice Call Handling for Appointments & Inquiries',
    description: 'Natural voice agents answering customer calls, booking appointments into your calendar, and routing urgent calls.',
    industryTag: 'VOICE AI',
    badge: 'Voice Setup',
    previewImage: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=1200&q=80',
    targetCategory: 'ai',
    liveUrl: '/templates?cat=ai',
  },
  {
    id: 'srv-rag',
    name: 'Searchable Team Knowledge Bases',
    headline: 'Instant Search Across Company Manuals & Docs',
    description: 'Fast, secure search for team handbooks, SOPs, and product documentation with exact source citations.',
    industryTag: 'DOCS SEARCH',
    badge: 'Enterprise',
    previewImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    targetCategory: 'ai',
    liveUrl: '/templates?cat=ai',
  },
  {
    id: 'srv-nfc',
    name: 'NFC Digital Business Cards',
    headline: '1-Tap Smartphone Contact Sharing & Lead Capture',
    description: 'Tap your physical card on any iPhone or Android to immediately share your contact info, social links, and portfolio.',
    industryTag: 'NFC CARDS',
    badge: 'Physical Kit',
    previewImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    targetCategory: 'software',
    liveUrl: '/templates?cat=software',
  },
];

export const AGENCY_PROJECTS: ProjectShowcaseItem[] = [
  {
    id: 'prj-titan-fitness',
    name: 'Titan Fitness — Built Beyond Limits',
    headline: 'Strength, Discipline & Performance Training Studio',
    description:
      'High-impact fitness studio platform engineered to showcase training programs, expert coaching mentors, studio facilities, and direct member inquiries.',
    industryTag: 'FITNESS & WELLNESS',
    badge: 'Live Client Site',
    previewImage: 'https://fitnesssite-6otl.vercel.app/images/hero-athlete.jpg',
    liveUrl: 'https://fitnesssite-6otl.vercel.app/',
    clientName: 'Titan Strength Studio',
    turnaround: '48 Hours',
    metrics: ['Program Catalog', 'Mentor Profiles', 'Direct Inquiry Flow'],
    techStack: ['Next.js', 'Tailwind CSS', 'Responsive UI', 'Vercel Edge'],
  },
  {
    id: 'prj-alta-realestate',
    name: 'ALTA Real Estate — Architectural Advisory',
    headline: 'New York Residences, Property Search & Expert Advisory',
    description:
      'Architectural real estate advisory website built for buying, selling, renting, and developing residences across New York City with interactive property search and agent directory.',
    industryTag: 'REAL ESTATE & ADVISORY',
    badge: 'Live Client Site',
    previewImage: 'https://alta-delta.vercel.app/images/hero-penthouse.jpg',
    liveUrl: 'https://alta-delta.vercel.app/',
    clientName: 'ALTA Real Estate NY',
    turnaround: '48 Hours',
    metrics: ['NYC Property Search', 'Agent Directory', 'Architectural Showcase'],
    techStack: ['Next.js', 'Tailwind CSS', 'Interactive UI', 'Vercel Edge'],
  },
  {
    id: 'prj-meridian-hospital',
    name: 'Meridian Multi-Speciality Hospital',
    headline: '14+ Medical Specialities, Diagnostics & 60-Second Booking',
    description:
      'Healthcare platform for Meridian Care & Speciality featuring 14+ medical specialities, 120+ senior consultants directory, 24/7 ER 1066 coordination, and 60-second appointment booking.',
    industryTag: 'HEALTHCARE & HOSPITAL',
    badge: 'Live Client Site',
    previewImage: 'https://meridian-phi-seven.vercel.app/images/care-hero.jpg',
    liveUrl: 'https://meridian-phi-seven.vercel.app/',
    clientName: 'Meridian Care & Speciality',
    turnaround: '48 Hours',
    metrics: ['14+ Specialities', '120+ Consultants', '24/7 ER 1066 Desk'],
    techStack: ['Next.js', 'Booking System', 'Tailwind CSS', 'Vercel Edge'],
  },
  {
    id: 'prj-trailblazers',
    name: 'TrailBlazers — Alpine Trekking & Expeditions',
    headline: 'Curated High-Altitude Expeditions Across Five Continents',
    description:
      'Adventure expedition platform featuring 50+ alpine trails and 14 summit peaks across the Himalayas, Patagonia, and the Dolomites with structured trek packages and booking.',
    industryTag: 'TRAVEL & EXPEDITIONS',
    badge: 'Live Client Site',
    previewImage: 'https://trailblazers-nine.vercel.app/images/hero-mountains.jpg',
    liveUrl: 'https://trailblazers-nine.vercel.app/',
    clientName: 'Trail Blazers Expeditions',
    turnaround: '48 Hours',
    metrics: ['50+ Alpine Trails', '14 Summit Peaks', 'Global Packages'],
    techStack: ['Next.js', 'Destination Showcase', 'Tailwind CSS', 'Vercel Edge'],
  },
  {
    id: 'prj-kernel-institute',
    name: 'Kernel Institute of Computer Studies',
    headline: 'Studio-Style Tech Education in Full-Stack, Data & Cloud',
    description:
      'Computer institute website in Rampur highlighting cohort admissions, programs in full-stack development, data science, cybersecurity & cloud, placement outcomes, and demo booking.',
    industryTag: 'EDUCATION & EDTECH',
    badge: 'Live Client Site',
    previewImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
    liveUrl: 'https://kernelinstitutes.vercel.app/',
    clientName: 'Kernel Institute Rampur',
    turnaround: '48 Hours',
    metrics: ['Course Catalog', 'Cohort Admissions', 'Demo Class Booking'],
    techStack: ['Next.js', 'Admissions UI', 'Tailwind CSS', 'Vercel Edge'],
  },
];
