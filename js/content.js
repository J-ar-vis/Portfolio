/* =====================================================================
   Everything you'd edit lives here: words, links, projects, colours.
   ===================================================================== */
const CERT_BASE = 'https://j-ar-vis.github.io/Portfolio/';
const certUrl = file => CERT_BASE + encodeURIComponent(file);

window.SITE = {
  name: 'Raju Kumar Thakur',
  github: 'https://github.com/J-ar-vis',
  linkedin: 'https://www.linkedin.com/in/raju-kumar-thakur-9232981b2/',
  email: 'mailto:thakurkumarraju2000@gmail.com',
  resume: 'https://drive.google.com/file/d/1dZKbUwxmLJaI__kko0VbXJ2RpXPdO7dQ/view?usp=sharing',
  certs: 'https://drive.google.com/drive/folders/1zO2gBZbcSG3juwTsMqmxjTivrBovEu2x?usp=sharing',
  clientSite: 'https://j-ar-vis.github.io/client-website/index.html',
  oldPortfolio: 'https://j-ar-vis.github.io/Portfolio/',
  brushes: 12,
  swarm: 42,
};

/* Continuously rotating roles & skills inside the Hero painted box */
window.ROLES = [
  'Product Manager',
  'AI Product Manager',
  'Product Analyst',
  'AI Business Intelligence',
  'Business Analyst – Growth',
  'Data Analyst',
  'Strategy & Operations',
  'Product 0 → 1',
  'AI & Automation Workflows',
  'SQL · PostgreSQL · Metabase',
  'Power BI · DAX · Tableau',
  'A/B Testing · CAC & Cohorts',
  'Python · REST APIs',
];

window.PAINT = {
  canvas: '#F1F2F0', blue: '#1C2FD0', blueLight: '#3E63FF', blueDeep: '#101A86',
  yellow: '#FFC20E', yellowLight: '#FFDE45', orange: '#FF8A12',
  red: '#E5391B', redLight: '#FF6A3C', redDeep: '#A81C10',
  green: '#0B7F5C', rose: '#D22B66', violet: '#6432C4',
  white: '#FBFBF7', graphite: '#3A3A42',
};

/* Featured gallery canvases (id must match a key in js/pictures.js) */
window.WORK = [
  {
    id: 'dayloop',
    title: 'DayLoop',
    url: 'https://j-ar-vis.github.io/dayloop/',
    note: 'Live Web App',
    text: 'Checkbox-first daily habit tracker & analytics engine on Supabase RLS with Recharts, green heatmaps, Chrome MV3 extension & macOS Reminders sync.',
    tags: ['TypeScript', 'Supabase RLS', 'Recharts', 'PWA'],
  },
  {
    id: 'phonemirror',
    title: 'PhoneMirror',
    url: 'https://github.com/J-ar-vis/PhoneMirror',
    note: 'Swift · Win & Mac',
    text: 'One-command local Android mirroring and control over Wi-Fi or USB, plus optional iPhone & iPad AirPlay viewing on Windows.',
    tags: ['Swift', 'scrcpy', 'ADB', 'AirPlay'],
  },
  {
    id: 'pizza-sales',
    title: 'Pizza Sales Dashboard Analysis',
    url: 'https://github.com/J-ar-vis/Pizza-Sales-Dashboard-Analysis-Project',
    note: '$817,860 rev',
    text: 'Analyzed 5 KPIs including $817,860 revenue and $38.31 AOV with SQL on 10,000+ records across 20+ locations. Peak sales on Fridays (16%); best-seller Classic Deluxe (2,453 sales).',
    tags: ['SQL', 'Excel', 'Dashboard'],
  },
  {
    id: 'olympic-data',
    title: 'Olympic Data Analysis (1896–2016)',
    url: 'https://github.com/J-ar-vis/Olympic-Data-Analysis-Project',
    note: '270K+ datasets',
    text: 'Visualized 270,000+ Olympic datasets in Tableau with filters, parameters & calculated fields by country, sport, gender & medal type. Key insights: USA post-2000s & USSR (1950–1980).',
    tags: ['Tableau', 'SQL', 'Excel'],
  },
  {
    id: 'blinkit-sales',
    title: 'Blinkit Sales Performance Analysis',
    url: 'https://github.com/J-ar-vis/Blinkit-Sales-Performance-Analysis',
    note: 'Power BI · DAX',
    text: 'Designed a 5,000-record Python dataset and 3 interactive dashboards in Power BI & Google Sheets tracking sales trends, growth rate, recurring customers & feedback ratings.',
    tags: ['Python', 'Power BI', 'Google Sheets', 'DAX'],
  },
  {
    id: 'client-website',
    title: 'Psychology Practice — Client Website',
    url: 'https://j-ar-vis.github.io/client-website/index.html',
    note: 'Live Client Site',
    text: 'Freelance responsive website (MannMehar) with discovery-call booking, session scheduling, workshop listings, business collaboration & service showcase.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
  },
];

/* Personal custom-built apps & side projects (each painted live on its own WebGL canvas) */
window.APPS = [
  {
    id: 'note-sync',
    title: 'Note Sync App',
    note: 'Personal Build',
    text: 'Custom cross-device note syncing app built for personal use — fast capture and seamless sync across phone & Mac.',
    url: 'https://github.com/J-ar-vis',
  },
  {
    id: 'galaxy-watch',
    title: 'Galaxy Watch Widget Sync → Mac',
    note: 'Personal Bridge',
    text: 'Custom desktop bridge syncing live Galaxy Watch widgets and glanceable rings straight to the macOS desktop.',
    url: 'https://github.com/J-ar-vis',
  },
  {
    id: 'music-store',
    title: 'Music Store Analysis (SQL)',
    note: '11 Tables',
    text: 'Complex SQL queries & joins across 11 relational tables covering sales, top customers, popular genres & revenue trends.',
    url: 'https://github.com/J-ar-vis/Music-Store-Analyst',
  },
  {
    id: 'ml-tqm',
    title: 'ML-Driven TQM Framework',
    note: '85% Accuracy',
    text: 'Quality monitoring ML model on 5,000+ records with 4 dashboards & sentiment analysis on 1,200+ feedback entries (-40% time).',
    url: 'https://github.com/J-ar-vis',
  },
  {
    id: 'pdfflow',
    title: 'PDFFlow',
    note: 'React · JS',
    text: 'Browser-based PDF workflow utility built with React & JavaScript for fast client-side merge/split document tasks.',
    url: 'https://github.com/J-ar-vis/pdfflow',
  },
  {
    id: 'web-builds',
    title: 'WAnderLust · Weather · More',
    note: 'Web Builds',
    text: 'Travel listing platform, live Weather App, interactive Music Player UI, Pet Adoption Page & 30-day DevOps log.',
    url: 'https://github.com/J-ar-vis?tab=repositories',
  },
];

/* All skill categories — Product & AI BI placed front and center */
window.SKILLS = [
  {
    title: 'Product Management & AI BI',
    featured: true,
    tags: ['AI Product Management', 'AI Business Intelligence', '0→1 Product Building', 'PRDs & Specs', 'Product Strategy', 'Roadmapping', 'Prioritization', 'User Research', 'UAT & Rollout', 'GTM Strategy', 'North-Star Metrics', 'A/B Experimentation', 'LLM & AI Workflows'],
  },
  {
    title: 'Product & Strategy',
    tags: ['Product Thinking', 'Cross-functional Collab', 'Stakeholder Mgmt', 'Process Improvement', 'Business Strategy', 'Operations', 'PRD', 'UAT', 'Requirements Gathering', 'Financial Modeling'],
  },
  {
    title: 'Business & Analytics',
    tags: ['Marketing Analytics', 'D2C Analysis', 'Pricing Strategy', 'Revenue Analysis', 'Funnel Analysis', 'Customer Behaviour', 'CAC & ROAS', 'KPI Tracking', 'A/B Testing', 'Cohort Analysis', 'User Segmentation', 'Data Reconciliation', 'Root Cause Analysis', 'Data Visualization'],
  },
  {
    title: 'Technical Skills',
    tags: ['SQL', 'Python', 'Pandas', 'NumPy', 'Java', 'DSA', 'EDA', 'Data Cleaning', 'Data Validation', 'ETL', 'REST API Integration', 'Dashboard Automation', 'Matplotlib'],
  },
  {
    title: 'Tools & Platforms',
    tags: ['Power BI', 'Tableau', 'Excel (Advanced)', 'Google Sheets', 'MySQL', 'PostgreSQL', 'Jupyter Notebook', 'BigQuery', 'Metabase', 'DBeaver', 'DAX', 'CleverTap', 'Freshchat', 'Meta Ads Manager', 'Google Ads Manager'],
  },
  {
    title: 'Cloud & DevOps',
    tags: ['Cloud Computing', 'DevOps Fundamentals', 'CI/CD', 'Oracle Cloud', 'Microsoft Azure', 'AWS (Basics)', 'Version Control'],
  },
  {
    title: 'Frontend (0→1 Builds)',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Git & GitHub'],
  },
  {
    title: 'Soft Skills',
    tags: ['Analytical Thinking', 'Problem Solving', 'Communication', 'Presentation', 'Adaptability', 'Ownership Mindset'],
  },
];

window.PROFICIENCY = [
  { name: 'Excel / Sheets', percent: 96 },
  { name: 'SQL', percent: 95 },
  { name: 'Power BI', percent: 94 },
  { name: 'Business Strategy', percent: 94 },
  { name: 'Product Management', percent: 93 },
  { name: 'AI Business Intel.', percent: 92 },
  { name: 'Tableau', percent: 92 },
  { name: 'Python (Pandas)', percent: 91 },
];

/* All 6 work & internship roles from older portfolio */
window.STORY = [
  {
    year: '2026',
    role: 'Business Analyst – Growth',
    badge: 'Product · PRD & Growth',
    company: 'Handpickd · Gurgaon',
    date: 'Apr 2026 – Oct 2026',
    bullets: [
      'Built 100+ production SQL queries in DBeaver and Metabase powering business trackers, agency reports, live analysis and automated WoW/MoM dashboards (~60% reporting efficiency lift).',
      'Automated customer-support reporting with a Python & API pipeline into Google Sheets, cutting cycles from 30–40 min to a one-click refresh (~90% time saved) tracking FRT, ART, CSAT, FCR & ageing.',
      'Ran A/B tests across 3 acquisition channels (calling, digital, offline) to refine targeting and ROI.',
      'Engineered CAC & cohort analytics across 3 funnel stages (Registration, Top-up, Paid Customer), covering drop-offs, retention, offer usage & discount codes.',
      'Authored the PRD for the promoter app and supported UAT & rollout for 150+ promoters across 3 cities.',
      'Established promoter-level CAC & segmentation frameworks, shifting evaluation from agency to individual economics (~30% better acquisition planning).',
    ],
    stack: 'SQL · DBeaver · Metabase · Python · REST APIs · Google Sheets · CleverTap · Freshchat',
  },
  {
    year: '2025',
    role: 'Analytical Intern – D2C',
    badge: 'Growth & Attribution',
    company: 'Honasa Consumer Ltd. (Mamaearth) · Gurgaon',
    date: 'Sep 2025 – Feb 2026',
    bullets: [
      'Analyzed multi-brand D2C datasets using SQL, Excel, and Power BI to uncover purchase patterns & channel conversion trends.',
      'Reconciled Meta Ads revenue, ROAS, impressions, and order data with internal dashboards to improve attribution accuracy.',
      'Diagnosed product-mapping quality gaps across EPD and EPD-Core classifications, improving segmentation reliability.',
      'Built weekly CRM and campaign dashboards tracking ROI, retention & category margins for leadership.',
    ],
    stack: 'SQL · Power BI · Excel · Google Sheets · Meta Ads Manager · Google Ads Manager',
  },
  {
    year: '2025',
    role: 'AI & Machine Learning Intern',
    badge: 'AI & Predictive Modeling',
    company: 'IBM SkillsBuild | AICTE · Remote',
    date: 'Jun 2025 – Jul 2025',
    bullets: [
      'Completed a 6-week virtual internship with 50+ hours of hands-on AI & ML training.',
      'Built a salary prediction model using Pandas, Matplotlib, and scikit-learn on 44,000+ salary records.',
      'Applied regression modeling, delivered final presentation, and earned 2+ certifications from IBM and Edunet.',
    ],
    stack: 'Python · Pandas · Matplotlib · scikit-learn',
  },
  {
    year: '2024',
    role: "Business Analytics Consultant – Founder's Office",
    badge: 'AI BI & IoT Analytics',
    company: 'Ezinore Pvt. Ltd. · Noida',
    date: 'Aug 2024 – Dec 2024',
    bullets: [
      'Processed and analyzed 1.5M+ rows of IoT time-series data to monitor solar panel performance.',
      'Improved predictive model accuracy and reduced energy losses, generating ₹2.5L+ annual savings.',
      'Designed 5+ Power BI dashboards for real-time monitoring, improving operational efficiency by 30%.',
      'Collaborated with AI/ML engineers to structure datasets, cutting manual adjustments by 40%.',
    ],
    stack: 'SQL · Python · Pandas · Excel · Power BI',
  },
  {
    year: '2024',
    role: 'Product Management Intern',
    badge: 'Product · GTM & Pricing',
    company: 'Bramer Pvt. Ltd. · Delhi',
    date: 'Apr 2024 – Jul 2024',
    bullets: [
      'Developed 5+ business cases and 3 financial models supporting investor presentations contributing to ₹60L+ funding.',
      'Conducted GTM research benchmarking 10+ competitors in a $250M+ drone technology market.',
      'Identified 17% YoY growth trends and recommended 15% cost-reduction opportunities.',
      'Supported product positioning, pricing insights & investor narrative development.',
    ],
    stack: 'GTM · Financial Modeling · Competitive Benchmarking · Pricing',
  },
  {
    year: '2023',
    role: "Operations Lead Intern – Founder's Office",
    badge: '0→1 Operations & Strategy',
    company: 'MathsLoyal Pvt. Ltd. · Remote (Part-time)',
    date: 'Dec 2023 – Mar 2024',
    bullets: [
      'Generated institutional leads and partnerships with schools & education platforms across Delhi NCR.',
      'Onboarded 20+ IIT and higher-education faculty for structured online doubt-solving sessions.',
      'Planned and coordinated 25+ academic workshops and seminars with leading schools.',
      'Worked directly with the founding team on operations strategy & partnership development.',
    ],
    stack: 'Operations Strategy · Partnerships · Outreach',
  },
];

/* Education (spotlight college card rendered prominently) */
window.EDUCATION = [
  {
    featured: true,
    college: 'Delhi Technological University (DTU)',
    degree: 'B.Tech – Automotive Engineering · Minor: Computer Science',
    year: '2021 – 2025 · New Delhi',
    desc: 'Studied core engineering fundamentals alongside Computer Science electives, product thinking, and analytics. Active leader in Engifest, LitFest & E-Cell.',
    score: 'CGPA: 7.3 / 10.0',
  },
  {
    degree: 'CBSE Class XII',
    college: 'North Delhi Public School',
    school: 'Science Stream · New Delhi',
    year: '2020',
    desc: 'Physics, Chemistry, Mathematics — CBSE Board Examination.',
    score: 'Score: 73.6%',
  },
  {
    degree: 'CBSE Class X',
    college: 'North Delhi Public School',
    school: 'New Delhi',
    year: '2018',
    desc: 'CBSE Board Examination — foundational schooling.',
    score: 'Score: 71.4%',
  },
];

/* Awards & Leadership (all 8 from older portfolio) */
window.ACHIEVEMENTS = [
  {
    icon: '🎯',
    title: 'Corporate Coordinator — Engifest 2024, DTU',
    desc: "Directed a 600+ member student team to deliver 70+ events for 1.5 lakh+ attendees across 100+ colleges — one of India's largest engineering fests.",
  },
  {
    icon: '🏆',
    title: 'Corporate Head & PR Core — Literature & Film Festival, DTU',
    desc: 'Secured ₹5 lakh in sponsorships from 4 corporate partners and launched PR campaigns across 16+ colleges, driving a 35% YoY engagement boost.',
  },
  {
    icon: '💰',
    title: '₹60L+ Investor Funding Contribution',
    desc: 'Developed financial models and business cases at Bramer Pvt. Ltd. supporting investor presentations leading to ₹60L+ in funding.',
  },
  {
    icon: '⚡',
    title: '₹2.5L+ Annual Savings — Ezinore',
    desc: 'Improved predictive model accuracy on 1.5M+ rows of IoT data, reducing energy losses and generating ₹2.5L+ in annual cost savings.',
  },
  {
    icon: '🤖',
    title: 'IBM AI/ML Internship — 85% Model Accuracy',
    desc: 'Built a salary prediction ML model with 85% accuracy on 44,000+ records and earned 2+ certifications from IBM and Edunet Foundation.',
  },
  {
    icon: '🌟',
    title: '13 Verified Certifications & Simulations',
    desc: 'Credentials from Google, Oracle, IBM, Microsoft, AWS, Board Infinity, EA, and TATA spanning Analytics, Cloud, DevOps, Web & Product.',
  },
  {
    icon: '🚀',
    title: 'Corporate Head — E-Cell, DTU',
    desc: 'Served as Corporate Head of the Entrepreneurship Cell at Delhi Technological University.',
  },
  {
    icon: '📱',
    title: 'Promoter App PRD — 150+ Promoters, 3 Cities',
    desc: 'Authored the PRD and supported UAT and rollout at Handpickd, building promoter-level CAC tracking that improved planning by nearly 30%.',
  },
];

/* All 13 verified certificate PDFs with brand keys for painted logos & color-washed tiles */
window.CERTS = [
  {
    brand: 'google',
    name: 'Google Data Analytics Professional Certificate',
    issuer: 'Google (Coursera) · 97.22% average across nine modules',
    year: 'Jun 2025',
    url: certUrl('Coursera Google Data Analytics Certificaton.pdf'),
  },
  {
    brand: 'oracle',
    name: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    year: 'Oct 2025',
    url: certUrl(' Oracle Cloud Infrastructure 2025 Certified Foundations Associate.pdf'),
  },
  {
    brand: 'oracle',
    name: 'Oracle Cloud Infrastructure 2025 Certified DevOps Professional',
    issuer: 'Oracle',
    year: 'Oct 2025',
    url: certUrl('Oracle Cloud Infrastructure 2025 Certified DevOps Professional Certification.pdf'),
  },
  {
    brand: 'google',
    name: 'Google Analytics Certification',
    issuer: 'Google',
    year: 'Apr 2025',
    url: certUrl('Google Analytics Certification.pdf'),
  },
  {
    brand: 'ibm',
    name: 'AI/ML Internship Certificate',
    issuer: 'IBM SkillsBuild + AICTE',
    year: 'Jul 2025',
    url: certUrl('IBM SkillsBuild Edunet-Artificial Intelligence Certigfication.pdf'),
  },
  {
    brand: 'gcloud',
    name: 'Introduction to SQL for BigQuery and Cloud SQL',
    issuer: 'Google Cloud',
    year: 'May 2025',
    url: certUrl('Introduction to SQL for BigQuery and Cloud SQL.pdf'),
  },
  {
    brand: 'microsoft',
    name: 'Microsoft Azure SQL',
    issuer: 'Microsoft · 90% grade',
    year: 'Jun 2025',
    url: certUrl('Microsoft Azure SQL Coursera 81OL3AP4NP81.pdf'),
  },
  {
    brand: 'microsoft',
    name: 'Modern Data Warehouse Analytics in Microsoft Azure',
    issuer: 'Microsoft',
    year: 'Jun 2025',
    url: certUrl('Modern Data Warehouse Analytics in Microsoft Azure Coursera K82OZCFAI40J.pdf'),
  },
  {
    brand: 'ea',
    name: 'EA Product Management Job Simulation',
    issuer: 'Electronic Arts (EA)',
    year: 'Jun 2025',
    url: certUrl('Product Management Job Simulation.pdf'),
  },
  {
    brand: 'tata',
    name: 'TATA Product Management Job Simulation',
    issuer: 'TATA Group',
    year: 'Nov 2024',
    url: certUrl('TATA certificate.pdf'),
  },
  {
    brand: 'aws',
    name: 'Getting Started with Data Analytics on AWS',
    issuer: 'AWS',
    year: 'Verified',
    url: certUrl('Getting Started with Data Analytics on AWS.pdf'),
  },
  {
    brand: 'google',
    name: 'Google IT Support',
    issuer: 'Google',
    year: 'Verified',
    url: certUrl('Google IT Support.pdf'),
  },
  {
    brand: 'boardinfinity',
    name: 'Frontend Full Stack Developer Certificate',
    issuer: 'Board Infinity',
    year: 'Verified',
    url: certUrl('Board infinity  frontend full stack developer certificates.pdf'),
  },
];
