// All site content lives here. Sources: the résumé PDF and the LinkedIn experience section.
// Where the two disagree, the résumé wins.

export const profile = {
  name: 'Srijan Kumar Gupta',
  title: 'Senior Software Engineer',
  company: 'CloudKaptan',
  location: 'Kolkata, India',
  email: 'srijankrgupta@gmail.com',
  linkedin: 'https://www.linkedin.com/in/srijankrgupta',
  trailblazer: 'https://www.salesforce.com/trailblazer/srijankgupta',
  resume: '/Srijan-Kumar-Gupta-Resume.pdf',
} as const;

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;

/**
 * Selected projects. `body` is split around `highlight` so the result can be set in bold
 * inside the sentence: body[0] + highlight + body[1].
 */
export type Project = { title: string; body: [string, string]; highlight?: string; stack: string[] };

export const projects: Project[] = [
  {
    title: 'Borrower loan portal',
    body: [
      'Rebuilt a lender’s legacy customer loan portal on Experience Cloud (LWR) with Lightning Web Components. Applicants now complete the loan application ',
      '.',
    ],
    highlight: '40% faster',
    stack: ['Experience Cloud (LWR)', 'LWC'],
  },
  {
    title: 'E-signature for loan contracts',
    body: [
      'Integrated DocuSign into the loan contract process. Signed contracts now come back in ',
      ' instead of about 3 days.',
    ],
    highlight: 'under 4 hours',
    stack: ['DocuSign', 'Q2 Lending'],
  },
  {
    title: 'Meta Lead Ads pipeline',
    body: [
      'An automated pipeline that captures leads from Meta Ads campaigns, brings ',
      ' into Salesforce and routes each one to the right team. It replaced about 15 hours a week of manual data entry.',
    ],
    highlight: '500+ a month',
    stack: ['Meta Lead Ads', 'Lead routing'],
  },
  {
    title: 'Self-serve loan pricing engine',
    body: [
      'A pricing engine driven by Custom Metadata for a US business lender. Its team now updates rate tiers themselves instead of raising IT tickets.',
      '',
    ],
    stack: ['Custom Metadata'],
  },
  {
    title: 'Salesforce to Amazon RDS migration',
    body: [
      'Wrote Apex and SOQL scripts for data correction, validation and count-based reconciliation across ',
      ' moved from Salesforce to Amazon RDS.',
    ],
    highlight: '500,000+ records',
    stack: ['Apex', 'SOQL', 'AWS RDS'],
  },
  {
    title: 'Loan document automation',
    body: [
      'Integrated Conga, Formstack and Adobe Sign to automate loan and agreement paperwork for financial-services clients, cutting manual processing time by ',
      '.',
    ],
    highlight: '30%',
    stack: ['Conga', 'Formstack', 'Adobe Sign'],
  },
];

export const alsoBuilt =
  'Experian credit-report and LetterStream borrower-mail integrations, LWC dashboards with Chart.js that show leadership live financial metrics, and the move of 20+ Process Builder automations to Flows ahead of the retirement.';

export const cloudkaptan = {
  company: 'CloudKaptan',
  context: 'Q2 Lending implementations for US and Australian lenders',
  location: 'Kolkata',
  roles: [
    { title: 'Senior Software Engineer', period: 'Jul 2025 – Present' },
    { title: 'Software Engineer', period: 'Jul 2023 – Jul 2025' },
  ],
  duties: [
    'Build custom Salesforce applications with Apex, Lightning Web Components and Flows, shaped around each lender’s process.',
    'Work with product managers, business analysts and client stakeholders to turn business requirements into technical designs.',
    'Run sprint demos and solution walkthroughs for clients and leadership.',
    'Review code for a 7-person agile team and mentor 3 junior developers.',
    'Deploy across sandbox and production environments with CI/CD and version control.',
    'Plan, track and document sprints in Jira and Confluence.',
  ],
};

export const earlier = [
  {
    title: 'Software Engineering Intern',
    company: 'Prepfully',
    where: 'Remote',
    period: 'Nov 2022 – Jul 2023',
    detail:
      'Built React/Next.js dashboards and a Question Bank feature that raised average session time by 25%. Contributed to 3 products built with Next.js.',
  },
  {
    title: 'Application Developer',
    company: 'One24',
    where: 'Freelance, remote',
    period: 'Jan – Mar 2023',
    detail: '',
  },
  {
    title: 'Web Developer Intern',
    company: 'UPDOT',
    where: 'Remote',
    period: 'Oct 2022',
    detail: 'Built a client website in HTML, CSS and JavaScript from Figma designs.',
  },
  {
    title: 'Full-stack Developer Intern',
    company: 'IEMLabs',
    where: 'Kolkata',
    period: 'Oct 2021 – Jul 2022',
    detail:
      'Led a team of 5+ developers on client projects, added threading to IEMSecure to cut scan time, and revamped the web-app CI/CD pipeline on AWS.',
  },
];

export const certifications = [
  { name: 'Platform Developer I', date: 'Jan 2026' },
  { name: 'Agentforce Specialist', date: 'Dec 2025' },
  { name: 'Data Cloud Consultant', date: 'Jun 2025' },
] as const;

export const trailhead = { rank: 'Double Star Ranger', badges: 219, superbadges: 19 } as const;

export const skills = [
  {
    group: 'Salesforce',
    items: [
      'Apex (Batch, Queueable, trigger frameworks)',
      'Lightning Web Components',
      'SOQL / SOSL',
      'Flows',
      'Platform Events',
      'Named Credentials',
      'Experience Cloud',
      'Custom Metadata',
      'Sharing & Security',
    ],
  },
  {
    group: 'Integrations',
    items: ['REST APIs', 'Experian', 'LetterStream', 'DocuSign', 'Adobe Sign', 'Conga', 'Formstack', 'Meta Lead Ads'],
  },
  { group: 'Platforms', items: ['Q2 Lending (CL Loan)', 'Data Cloud', 'Agentforce'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'CI/CD', 'Data Loader', 'Jira', 'Confluence', 'Docker', 'AWS (S3, RDS)'] },
  { group: 'Languages', items: ['JavaScript', 'Python', 'SQL', 'Java', 'React', 'Next.js', 'HTML / CSS'] },
] as const;

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'Calcutta Institute of Engineering and Management',
  period: '2019 – 2023',
  grade: '9.60 / 10 CGPA',
} as const;
