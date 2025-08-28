
export const NEWS_CATEGORIES = [
  'ICE Updates',
  'Protests',
  'Public Safety',
  'Community',
] as const;

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export type NewsArticle = {
  id: string;
  headline: string;
  description: string;
  source: string;
  type: 'official' | 'community';
  category: NewsCategory;
  location: string;
  timestamp: string;
  url: string;
};

export const MOCK_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    headline: 'ICE ERO Washington D.C. arrests 2 unlawfully present noncitizens convicted of rape, homicide',
    description: 'Enforcement and Removal Operations (ERO) Washington, D.C. arrested two noncitizens with criminal convictions during targeted enforcement actions in Virginia.',
    source: 'ICE Newsroom',
    type: 'official',
    category: 'ICE Updates',
    location: 'Washington, D.C.',
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
    url: 'https://www.ice.gov/news/releases/ice-ero-washington-dc-arrests-2-unlawfully-present-noncitizens-convicted-rape',
  },
  {
    id: 'news-2',
    headline: 'Pro-immigration rally planned at state capitol this weekend',
    description: 'A coalition of community groups has announced a peaceful demonstration to advocate for immigrant rights, scheduled for Saturday afternoon.',
    source: 'Community Times',
    type: 'community',
    category: 'Protests',
    location: 'Austin, TX',
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(), // 5 hours ago
    url: '#',
  },
  {
    id: 'news-3',
    headline: 'FBI releases annual report on national crime statistics',
    description: 'The FBI has published its latest Uniform Crime Reporting (UCR) data, showing trends in violent and property crime across the country.',
    source: 'FBI.gov',
    type: 'official',
    category: 'Public Safety',
    location: 'National',
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), // 1 day ago
    url: 'https://cde.ucr.cjis.gov/',
  },
  {
    id: 'news-4',
    headline: 'Local NGO offers free legal aid clinics for asylum seekers',
    description: 'The "Immigrant Hope" organization is hosting a series of free legal clinics throughout the month to assist individuals navigating the asylum process.',
    source: 'Immigrant Hope',
    type: 'community',
    category: 'Community',
    location: 'Los Angeles, CA',
    timestamp: new Date(Date.now() - 3600000 * 48).toISOString(), // 2 days ago
    url: '#',
  },
  {
    id: 'news-5',
    headline: 'ERO Boston removes unlawfully present Brazilian man convicted of child rape',
    description: 'ERO Boston removed a 28-year-old unlawfully present Brazilian national convicted of aggravated rape of a child.',
    source: 'ICE Newsroom',
    type: 'official',
    category: 'ICE Updates',
    location: 'Boston, MA',
    timestamp: new Date(Date.now() - 3600000 * 72).toISOString(), // 3 days ago
    url: 'https://www.ice.gov/news/releases/ero-boston-removes-unlawfully-present-brazilian-man-convicted-child-rape-wanted',
  },
   {
    id: 'news-6',
    headline: 'Workers rights march draws thousands in Chicago',
    description: 'Thousands marched downtown to demand better wages and working conditions for essential workers.',
    source: 'Associated Press',
    type: 'official',
    category: 'Protests',
    location: 'Chicago, IL',
    timestamp: new Date(Date.now() - 3600000 * 96).toISOString(), // 4 days ago
    url: '#',
  },
];
