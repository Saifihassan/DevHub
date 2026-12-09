export interface ProjectShowcaseItem {
  id: string;
  index: string;
  name: string;
  domain: string;
  liveUrl: string;
}

export const AGENCY_PROJECTS: ProjectShowcaseItem[] = [
  {
    id: 'prj-sukoon',
    index: '01',
    name: 'Sukoon',
    domain: 'sukoon-khaki.vercel.app',
    liveUrl: 'https://sukoon-khaki.vercel.app/',
  },
  {
    id: 'prj-alta',
    index: '02',
    name: 'Alta',
    domain: 'alta-delta.vercel.app',
    liveUrl: 'https://alta-delta.vercel.app/',
  },
  {
    id: 'prj-fitness-site',
    index: '03',
    name: 'Fitness Site',
    domain: 'fitnesssite-6otl.vercel.app',
    liveUrl: 'https://fitnesssite-6otl.vercel.app/',
  },
  {
    id: 'prj-trailblazers',
    index: '04',
    name: 'Trailblazers',
    domain: 'trailblazers-nine.vercel.app',
    liveUrl: 'https://trailblazers-nine.vercel.app/',
  },
  {
    id: 'prj-meridian',
    index: '05',
    name: 'Meridian',
    domain: 'meridian-phi-seven.vercel.app',
    liveUrl: 'https://meridian-phi-seven.vercel.app/',
  },
  {
    id: 'prj-kernel-institutes',
    index: '06',
    name: 'Kernel Institutes',
    domain: 'kernelinstitutes.vercel.app',
    liveUrl: 'https://kernelinstitutes.vercel.app/',
  },
];
