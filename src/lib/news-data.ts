

export const NEWS_CATEGORIES = [
  'Community',
  'ICE Updates',
  'Politics',
  'Protests',
  'Public Safety',
  'World',
  'Environment',
  'Tech',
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
  content: string;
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
    content: 'WASHINGTON — Enforcement and Removal Operations (ERO) Washington, D.C. arrested two noncitizens with criminal convictions during targeted enforcement actions in Virginia in April. The foreign fugitives, who were unlawfully present in the United States, were convicted of rape and aggravated homicide. ERO Washington, D.C. officers assigned to the an ERO mobile criminal apprehension team, arrested a 40-year-old citizen of El Salvador in Fairfax on April 22. He is an unlawfully present foreign fugitive who was convicted of aggravated homicide in El Salvador in November 2011 and sentenced to 10 years in prison. He is also a member of a transnational criminal street gang. The Salvadoran man illegally entered the United States on an unknown date and at an unknown location without being inspected or admitted by a U.S. immigration official.',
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
    content: 'AUSTIN — A broad coalition of community and immigrant rights organizations will hold a peaceful demonstration at the Texas State Capitol this Saturday. Organizers say the goal is to raise awareness about recent state-level immigration policies and to advocate for a more humane approach. The event is scheduled to begin at 2 p.m. and will feature speakers from various advocacy groups, as well as live music. "We want our voices to be heard," said organizer Maria Sanchez. "This is about families, about our neighbors, and about the economic and cultural contributions of immigrants to our state." Local police have stated they are aware of the event and will be present to ensure public safety. Some traffic delays are expected in the downtown area during the rally.',
  },
    {
    id: 'news-sudan-darfur',
    headline: 'Genocidal Campaign Escalates in Darfur, Sudan',
    description: 'The civil war in Sudan has devolved into a genocidal campaign in the Darfur region, with non-Arab communities being systematically targeted for extermination by the RSF and allied militias.',
    source: 'Human Rights Watch',
    type: 'community',
    category: 'World',
    location: 'Darfur, Sudan',
    timestamp: new Date(Date.now() - 3600000 * 8).toISOString(), // 8 hours ago
    url: '#',
    content: 'The ongoing civil war between the Sudanese Armed Forces (SAF) and the Rapid Support Forces (RSF) has escalated into a genocidal campaign, particularly in the Darfur region. Non-Arab communities like the Masalit, Zaghawa, and Fur are being targeted for extermination. The conflict has led to widespread ethnic massacres, the discovery of mass graves, and systematic sexual and gender-based violence. The RSF and their allied forces are reportedly responsible for intensified ethnically motivated killings, prompting international condemnation and sanctions against RSF leadership.',
  },
  {
    id: 'news-gaza-palestine',
    headline: 'Amnesty International Reports Genocidal Acts by Israel in Gaza',
    description: 'Amnesty International has concluded that Israel is committing genocide against Palestinians in Gaza, citing mass killings and the deliberate infliction of conditions of life calculated to bring about physical destruction.',
    source: 'Amnesty International',
    type: 'community',
    category: 'World',
    location: 'Gaza',
    timestamp: new Date(Date.now() - 3600000 * 12).toISOString(), // 12 hours ago
    url: '#',
    content: 'Following the Hamas-led attacks on October 7, 2023, Israel\'s military offensive in Gaza has led to what Amnesty International and other human rights organizations are calling genocidal acts. Reports detail mass civilian killings, the causing of serious bodily and mental harm, and the deliberate infliction of conditions of life calculated to bring about the physical destruction of the Palestinian population. Numerous UN experts have also cited evidence of genocidal intent, pointing to statements made by senior Israeli officials.',
  },
  {
    id: 'news-myanmar-rohingya',
    headline: 'Persecution and Genocide of Rohingya Continues in Myanmar',
    description: 'The Rohingya people in Myanmar continue to face a campaign of ethnic cleansing and genocide, including mass killings, rape, and the destruction of villages, forcing over a million to flee.',
    source: 'UN Special Rapporteur',
    type: 'official',
    category: 'World',
    location: 'Rakhine State, Myanmar',
    timestamp: new Date(Date.now() - 3600000 * 18).toISOString(), // 18 hours ago
    url: '#',
    content: 'The military in Myanmar has been conducting a campaign of ethnic cleansing and genocide against the Rohingya people since 2016. This has included mass killings, rape, and the razing of villages, leading over a million Rohingya to flee to neighboring Bangladesh. Those who remain in Rakhine State face severe human rights violations, such as forced labor, denial of citizenship, and restricted access to essential services, in what is described as an apartheid-like system.',
  },
  {
    id: 'news-propublica-disaster-relief',
    headline: 'Investigation Reveals Flaws in Federal Disaster Relief Distribution',
    description: 'A new report from ProPublica uncovers significant disparities in how federal aid is distributed after natural disasters, often leaving low-income communities behind.',
    source: 'ProPublica',
    type: 'community',
    category: 'Politics',
    location: 'National',
    timestamp: new Date(Date.now() - 3600000 * 20).toISOString(), // 20 hours ago
    url: '#',
    content: 'A comprehensive investigation by ProPublica has revealed systemic inequities in the distribution of federal disaster relief funds. The report, which analyzed data from the past decade, found that wealthier communities often receive aid faster and in greater amounts than lower-income communities, even when the latter are more severely affected. The investigation highlights bureaucratic hurdles and a lack of on-the-ground support as key factors contributing to the disparity. Lawmakers are calling for a review of FEMA\'s policies in response to the findings.',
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
    content: 'WASHINGTON — The Federal Bureau of Investigation today released its annual compilation of crime statistics, known as the Uniform Crime Reporting (UCR) Program. The data, collected from law enforcement agencies across the United States, provides a comprehensive overview of crime in the nation. The 2023 report indicates a 3.1% decrease in violent crime compared to the previous year, while property crime saw a slight increase of 1.5%. The report also breaks down data by state and metropolitan area, offering insights into regional crime trends. Criminologists caution that the data represents reported crimes and does not capture all criminal activity. The full report and interactive data tools are available on the FBI\'s website.',
  },
  {
    id: 'news-china-uyghur',
    headline: 'Uyghur Persecution in Xinjiang Characterized as Genocide',
    description: 'Human rights organizations have characterized China\'s persecution of Uyghurs and other Muslim minorities in Xinjiang as genocide, citing mass arbitrary arrests, forced labor, and violations of reproductive rights.',
    source: 'Uyghur Tribunal',
    type: 'community',
    category: 'World',
    location: 'Xinjiang, China',
    timestamp: new Date(Date.now() - 3600000 * 36).toISOString(), // 1.5 days ago
    url: '#',
    content: 'In the Xinjiang region of China, the Uyghur people and other Muslim minorities are facing a campaign of persecution that many experts and organizations have labeled as genocide. The reported abuses include mass arbitrary detention in "re-education" camps, extensive forced labor, mass surveillance, and severe restrictions on cultural and religious practices. Furthermore, reports from the independent Uyghur Tribunal have concluded that violations of reproductive rights, such as forced sterilization, may constitute genocidal intent by the state.',
  },
  {
    id: 'news-marshall-project-solitary',
    headline: 'States Re-evaluate Solitary Confinement as New Data Emerges on Mental Health Impact',
    description: 'The Marshall Project reports on a growing bipartisan movement to limit or end the use of solitary confinement in U.S. prisons, citing both humanitarian concerns and new research.',
    source: 'The Marshall Project',
    type: 'community',
    category: 'Public Safety',
    location: 'National',
    timestamp: new Date(Date.now() - 3600000 * 42).toISOString(), // 1.75 days ago
    url: '#',
    content: 'A new report from The Marshall Project shows a significant shift in how states are approaching solitary confinement. Driven by new data on the severe and long-lasting psychological effects of isolation, at least a dozen states have introduced legislation to limit or ban the practice. The report highlights personal stories from formerly incarcerated individuals and insights from corrections officials who are now advocating for alternative forms of discipline and rehabilitation. The movement is gaining bipartisan support, with lawmakers from both parties citing the high cost and poor outcomes associated with prolonged isolation.',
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
    content: 'LOS ANGELES — The nonprofit organization Immigrant Hope has announced it will be holding free legal aid clinics every Friday this month. The clinics are aimed at providing legal assistance to individuals and families seeking asylum in the United States. Volunteer attorneys will be available to answer questions, help with paperwork, and provide information about the complex legal process. "Access to legal representation is a major barrier for many asylum seekers," said a spokesperson for the organization. "We hope these clinics can provide a much-needed resource for our community." The clinics will be held at their downtown office, and appointments are recommended, though walk-ins will be accepted if space is available.',
  },
   {
    id: 'news-ethiopia-amhara',
    headline: 'Active Genocide Alert Issued for Amhara Region in Ethiopia',
    description: 'The Lemkin Institute has issued an Active Genocide Alert for the Amhara region of Ethiopia, citing ongoing killings of ethnic Amharas by various armed groups using military drones and other heavy weaponry.',
    source: 'Lemkin Institute for Genocide Prevention',
    type: 'community',
    category: 'World',
    location: 'Amhara, Ethiopia',
    timestamp: new Date(Date.now() - 3600000 * 60).toISOString(), // 2.5 days ago
    url: '#',
    content: 'The conflict in the Amhara region of Ethiopia has prompted an Active Genocide Alert from the Lemkin Institute. There are widespread reports of killings targeting ethnic Amharas by various armed factions, including the federal government. The violence involves the use of military drones and has included accusations of chemical weapons deployment. The situation in the neighboring Tigray region also remains dire, with continued reports of atrocities committed by Eritrean and Amhara forces, highlighting a complex and devastating regional conflict.',
  },
  {
    id: 'news-5',
    headline: 'ERO Boston removes unlawfully present man convicted of serious crimes against a minor',
    description: 'ERO Boston removed a 28-year-old unlawfully present Brazilian national convicted of a serious offense against a child.',
    source: 'ICE Newsroom',
    type: 'official',
    category: 'ICE Updates',
    location: 'Boston, MA',
    timestamp: new Date(Date.now() - 3600000 * 72).toISOString(), // 3 days ago
    url: 'https://www.ice.gov/news/releases/ero-boston-removes-unlawfully-present-brazilian-man-convicted-child-rape-wanted',
    content: 'BOSTON — Enforcement and Removal Operations (ERO) Boston removed a 28-year-old unlawfully present Brazilian national on May 15. The man was convicted of a serious offense against a child in the Worcester Superior Court in December 2020 and sentenced to five to seven years in prison. He was also wanted by law enforcement authorities in Brazil for a homicide. The Brazilian national was transferred to ERO Boston custody on May 10 and removed from the United States via an ICE Air Operations flight. He was turned over to Brazilian law enforcement authorities upon his arrival in Brazil.',
  },
  {
    id: 'news-conversation-gardens',
    headline: 'Why Community Gardens Are a Key Tool for Urban Resilience, According to Research',
    description: 'An urban planning scholar from The Conversation explains how community gardens do more than just provide food—they build social cohesion and improve public health.',
    source: 'The Conversation',
    type: 'community',
    category: 'Community',
    location: 'National',
    timestamp: new Date(Date.now() - 3600000 * 84).toISOString(), // 3.5 days ago
    url: '#',
    content: 'New research highlighted in The Conversation demonstrates that community gardens are a vital component of urban infrastructure. Written by a leading academic in urban planning, the article explains that beyond providing fresh produce, these green spaces are critical for fostering social connections among neighbors, improving mental and physical health, and increasing biodiversity in cities. The piece argues that city planners should prioritize the development and protection of community gardens as a low-cost, high-impact strategy for building more resilient and equitable urban environments.',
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
    content: 'CHICAGO — An estimated 5,000 people marched through downtown Chicago on Monday, calling for increased wages and improved safety protections for essential workers. The march, organized by a coalition of labor unions, included healthcare workers, grocery store employees, and delivery drivers. Protesters carried signs with messages like "Heroes Pay" and "Safety First." The march began at Millennium Park and proceeded to City Hall, where union leaders delivered speeches. The event was peaceful, and while there were some traffic disruptions, no arrests were made. Organizers said they hope the march will put pressure on employers and lawmakers to address their concerns.',
  },
  {
    id: 'news-tech-1',
    headline: 'New AI Tool Helps Non-Profits Optimize Community Outreach Efforts',
    description: 'A tech startup has launched a free AI-powered platform designed to help non-profits analyze demographic data and improve their outreach strategies.',
    source: 'Tech Today',
    type: 'community',
    category: 'Tech',
    location: 'San Francisco, CA',
    timestamp: new Date(Date.now() - 3600000 * 10).toISOString(),
    url: '#',
    content: 'A Bay Area startup, "Connective AI," has released a new platform aimed at empowering non-profit organizations. The tool uses artificial intelligence to analyze public census data and social media trends, providing insights into how non-profits can more effectively reach their target communities. The platform is being offered for free to registered 501(c)(3) organizations. Early adopters have reported a significant increase in engagement for community events and resource awareness campaigns. The company stated its mission is to "democratize data science for social good."',
  },
  {
    id: 'news-env-1',
    headline: 'EPA Announces New Grant Program for Urban Air Quality Monitoring',
    description: 'The Environmental Protection Agency has launched a new grant program to fund community-led projects for monitoring urban air quality.',
    source: 'EPA.gov',
    type: 'official',
    category: 'Environment',
    location: 'National',
    timestamp: new Date(Date.now() - 3600000 * 48).toISOString(),
    url: '#',
    content: 'WASHINGTON D.C. – The U.S. Environmental Protection Agency (EPA) has announced the availability of $20 million in grants for community-based air quality monitoring projects. The program aims to empower local communities to take an active role in tracking air pollution and developing solutions. The grants are available to non-profit organizations, local governments, and tribal nations. "This funding will help communities, especially those historically overburdened by pollution, to get the data they need to advocate for cleaner air," said the EPA Administrator in a statement. The deadline for applications is in three months.',
  },
  {
    id: 'news-env-2',
    headline: 'Community Solar Projects on the Rise, Bringing Renewable Energy to More Homes',
    description: 'A new report shows a 40% increase in community solar installations over the past year, making clean energy more accessible for renters and low-income households.',
    source: 'Solar Energy Today',
    type: 'community',
    category: 'Environment',
    location: 'National',
    timestamp: new Date(Date.now() - 3600000 * 72).toISOString(),
    url: '#',
    content: 'Community solar projects are becoming an increasingly popular way to expand access to renewable energy. Unlike rooftop solar, these projects allow multiple people to benefit from a single, larger solar array. A report released this week shows that the capacity of community solar has grown by 40% in the last year alone. Experts say this model is crucial for providing clean energy options to renters, apartment dwellers, and households that cannot afford the upfront cost of installing their own panels. Several states have introduced new incentives to further boost the growth of these shared renewable systems.',
  },
  {
    id: 'news-env-3',
    headline: 'Conservation Groups Partner to Restore 10,000 Acres of Wetlands',
    description: 'A coalition of environmental non-profits has announced an ambitious partnership to restore critical wetland habitats along the Gulf Coast, aiming to improve water quality and protect against storm surge.',
    source: 'National Wildlife Federation',
    type: 'official',
    category: 'Environment',
    location: 'Gulf Coast, USA',
    timestamp: new Date(Date.now() - 3600000 * 120).toISOString(),
    url: '#',
    content: 'In a major effort to bolster coastal resilience, several leading conservation groups have joined forces to restore 10,000 acres of wetlands. The project will focus on areas that have been degraded by development and pollution. Wetlands play a crucial role in filtering water, providing habitat for wildlife, and serving as a natural buffer against hurricanes and storm surge. The partnership will involve replanting native vegetation and removing invasive species. "This is a long-term investment in the health of our ecosystems and the safety of our coastal communities," said a project leader.',
  },
];
