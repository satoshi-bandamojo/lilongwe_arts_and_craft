import type { NavItem } from '../types/lcac';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/', pageKey: 'home' },
  { label: 'About Us', path: '/about', pageKey: 'about' },
  { label: 'Programmes', path: '/programmes', pageKey: 'programmes' },
  { label: 'Gallery', path: '/gallery', pageKey: 'gallery' },
  { label: 'News & Events', path: '/news', pageKey: 'news' },
  { label: 'Partnerships', path: '/partnerships', pageKey: 'partnerships' },
  { label: 'Contact', path: '/contact', pageKey: 'contact' },
];

export const INSTITUTIONAL_IDENTITY = {
  name: 'Lilongwe Centre for Arts and Craft',
  abbreviation: 'LCAC',
  location: 'Mtandire Township, Lilongwe, Malawi',
  statusNotice:
    'Proposed community institution — LCAC is currently in the establishment and planning phase. The figures, programmes and facilities shown here describe the proposed concept, not existing operations.',
  tagline: 'Creative Skills, Practical Enterprise and Community Learning.',
  vision:
    'A Malawi where disadvantaged young people can use creative skills, knowledge and culture to build secure and independent livelihoods.',
  mission:
    'To establish a community creative skills centre in Mtandire that provides practical arts training, entrepreneurship support, mentorship and cultural learning for vulnerable young people.',
  overallGoal:
    'To establish an inclusive community creative skills hub in Mtandire Township that equips disadvantaged young people aged 15–35 with practical artistic training, enterprise capability, and pathways to dignified employment and self-employment.',
  coreValues: [
    {
      title: 'Creativity',
      description: 'Encouraging original expression and artistic exploration in both traditional and contemporary work.',
    },
    {
      title: 'Excellence',
      description: 'Taking care with craftsmanship, design quality and professional standards.',
    },
    {
      title: 'Inclusion',
      description: 'Making studio learning welcoming and accessible to out-of-school youth, young mothers and young people with disabilities.',
    },
    {
      title: 'Integrity',
      description: 'Working with transparency, accountability and careful use of resources.',
    },
    {
      title: 'Innovation',
      description: 'Connecting Malawian craft knowledge with current design methods, digital tools and sustainable materials.',
    },
    {
      title: 'Cultural Heritage',
      description: 'Preserving and teaching Malawian artistic traditions so they remain relevant to future generations.',
    },
    {
      title: 'Empowerment',
      description: 'Helping young people develop confidence and practical skills to make decisions about their own work and livelihoods.',
    },
    {
      title: 'Community Service',
      description: 'Contributing to social connection and shared pride in Mtandire Township and wider Lilongwe.',
    },
    {
      title: 'Sustainability',
      description: 'Using materials responsibly and supporting creative work that can provide a reliable income over time.',
    },
  ],
  challengesAddressed: [
    'Youth unemployment',
    'Poverty',
    'Drug and substance abuse',
    'Crime',
    'School dropout',
    'Teenage pregnancies and early marriages',
    'Gender-based violence',
    'Lack of employable skills',
    'Limited access to business opportunities',
  ],
  specificObjectives: [
    'Deliver structured, practice-oriented training across 14 traditional, design, digital, and performing arts disciplines.',
    'Integrate entrepreneurship, pricing, branding, and financial literacy into every creative training pathway.',
    'Provide holistic life skills education addressing leadership, personal wellbeing, civic responsibility, and gender equality.',
    'Establish a dedicated Innovation Hub for product experimentation, prototyping, mentorship, and design competitions.',
    'Support emerging youth enterprises through business incubation, cooperative formation, and market linkages.',
    'Preserve and elevate Malawian cultural crafts while expanding participation in local, tourism, and export creative economies.',
  ],
  targetBeneficiaries: [
    {
      group: 'Youth Aged 15–35',
      detail: 'Primary focus on vulnerable and economically disadvantaged young women and men in Mtandire Township and surrounding Lilongwe communities.',
    },
    {
      group: 'School Dropouts & Unemployed Youth',
      detail: 'Young people seeking practical, hands-on vocational skills outside conventional academic pathways.',
    },
    {
      group: 'Young Mothers',
      detail: 'Supportive, flexible creative and enterprise training to foster economic independence and household stability.',
    },
    {
      group: 'People with Disabilities',
      detail: 'Accessible studio participation and adapted creative craft pathways built around individual strengths.',
    },
    {
      group: 'Untrained Talented Artists',
      detail: 'Self-taught makers and performers seeking technical refinement, product quality standards, and commercial market access.',
    },
  ],
  proposedGovernance: [
    {
      role: 'Board of Trustees',
      responsibility:
        'Proposed fiduciary oversight body responsible for institutional strategy, ethical accountability, resource stewardship, and safeguarding policies.',
    },
    {
      role: 'Executive Director',
      responsibility:
        'Proposed chief executive role overseeing institutional establishment, strategic partnerships, stakeholder engagement, and overall operational leadership.',
    },
    {
      role: 'Programme Manager',
      responsibility:
        'Proposed academic and studio lead coordinating the 14 creative disciplines, entrepreneurship training, life skills modules, and mentorship schedules.',
    },
    {
      role: 'Finance, Administration & Partnerships Manager',
      responsibility:
        'Proposed operational role managing financial transparency, donor reporting, administration, and institutional partner coordination.',
    },
    {
      role: 'Advisory Council',
      responsibility:
        'Proposed consultative circle of master artisans, educators, creative industry practitioners, and community leaders guiding curriculum relevance and cultural integrity.',
    },
  ],
};

export const PROPOSED_FIVE_YEAR_TARGETS = [
  {
    value: '3,000',
    label: 'Young People Trained',
    detail: 'Proposed five-year target for youth aged 15–35 equipped with marketable creative and craft skills.',
  },
  {
    value: '≥ 60%',
    label: 'Employed or Self-Employed',
    detail: 'Proposed target proportion of participants moving into employment or self-employment within 12 months.',
  },
  {
    value: '500',
    label: 'Youth-Led Creative Enterprises',
    detail: 'Proposed target number of sustainable creative micro-enterprises and cooperatives established over five years.',
  },
];

export const BEYOND_SKILLS_PILLARS = [
  {
    id: 'innovation',
    number: '01',
    title: 'Innovation & Product Development',
    summary:
      'The proposed Innovation Hub would give learners space to test materials, develop craft products and receive feedback from mentors.',
    points: [
      'Product design',
      'Experimentation',
      'Prototyping',
      'Collaboration with mentors',
      'Design competitions',
    ],
  },
  {
    id: 'entrepreneurship',
    number: '02',
    title: 'Entrepreneurship & Business Development',
    summary:
      'Creative training would be accompanied by practical business learning, including pricing, financial record keeping, marketing, registration and cooperative work.',
    points: [
      'Business planning & pricing',
      'Marketing, branding & digital marketing',
      'Financial literacy & customer service',
      'Export readiness & customer relations',
      'Shared workspaces & business registration support',
      'Cooperative formation & microfinance access',
    ],
  },
  {
    id: 'markets',
    number: '03',
    title: 'Market Access & Creative Enterprise',
    summary:
      'LCAC plans to help learners understand markets for craft and media work, including local buyers, public showcases and hospitality or corporate commissions.',
    points: [
      'Annual art festivals & monthly craft showcases',
      'Tourism partnerships, hotel & airport souvenir shops',
      'Corporate gift production',
    ],
  },
];

export const ENTREPRENEURSHIP_TOPICS = [
  'Business planning',
  'Marketing',
  'Branding',
  'Financial literacy',
  'Customer service',
  'Pricing',
  'Digital marketing',
];

export const LIFE_SKILLS_TOPICS = [
  'Leadership',
  'Sexual and reproductive health',
  'HIV/AIDS awareness',
  'Drug abuse prevention',
  'Conflict resolution',
  'Gender equality',
  'Personal development',
  'Communication skills',
  'Emotional intelligence',
  'Civic responsibility',
];

export const EXPECTED_IMPACT_OUTCOMES = [
  {
    title: 'Youth Skills',
    description:
      'Helping vulnerable young people in Mtandire Township develop practical skills for work and independent enterprise.',
  },
  {
    title: 'Employment & Self-Employment',
    description:
      'Preparing participants for paid work or income-generating activities in craft production, design, media and creative enterprise.',
  },
  {
    title: 'Enterprise Development',
    description:
      'Incubating viable youth-led creative studios, artisan cooperatives, and micro-enterprises supported by shared workspaces and mentorship.',
  },
  {
    title: 'Poverty Reduction',
    description:
      'Creating sustainable household livelihood pathways for school dropouts, young mothers, and economically disadvantaged youth.',
  },
  {
    title: 'Cultural Heritage Preservation',
    description:
      'Documenting, teaching, and modernising indigenous Malawian pottery, basketry, wood carving, beadwork, and performing arts.',
  },
  {
    title: 'Gender Equality',
    description:
      'Championing equal participation, leadership, and safe studio environments for young women and young mothers across every discipline.',
  },
  {
    title: 'Personal Development',
    description:
      'Building communication, conflict resolution and emotional skills through integrated life skills learning.',
  },
  {
    title: 'Community Development',
    description:
      'Supporting public interest in the arts and creating opportunities for creative work within Mtandire Township.',
  },
];

export const CONTACT_PLACEHOLDERS = {
  addressLine1: 'Mtandire Township',
  addressLine2: 'Lilongwe, Central Region, Malawi',
  emailPlaceholder: 'Institutional email to be confirmed upon establishment',
  phonePlaceholder: 'Telephone contact to be confirmed upon establishment',
  socialPlaceholders: [
    { platform: 'Instagram', handle: 'Official channel to be announced' },
    { platform: 'Facebook', handle: 'Official channel to be announced' },
    { platform: 'LinkedIn', handle: 'Official channel to be announced' },
    { platform: 'YouTube', handle: 'Official channel to be announced' },
  ],
};
