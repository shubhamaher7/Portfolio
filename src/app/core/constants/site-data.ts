import { SiteConfig, Experience, Project, SkillCategory, QuickFact, PhilosophyItem, Education, Certification, SpokenLanguage } from '../models';

/**
 * Centralized site configuration and personal data.
 * All portfolio content is managed here — not hardcoded in templates.
 */

export const SITE_CONFIG: SiteConfig = {
  name: 'Shubham Aher',
  title: 'Associate Consultant | Software Engineer',
  role: 'Associate Consultant · Cloud & Full-Stack',
  tagline: 'I build scalable enterprise applications, cloud solutions and modern digital experiences.',
  description: 'Associate Consultant with 3.4 years of experience specializing in Angular, TypeScript, Node.js, AWS Serverless and enterprise architectures.',
  email: 'shubhamaher32132@gmail.com',
  phone: '+91 9139175209',
  location: 'Pune, India',
  resumePath: 'assets/resume/Shubham-Aher-Resume.pdf',
  contactEndpoint: 'https://formsubmit.co/ajax/shubhamaher32132@gmail.com',
  socialLinks: [
    {
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/shubhamaher-r-d-explorer',
      icon: 'linkedin',
      ariaLabel: 'Visit Shubham Aher on LinkedIn',
    },
    {
      label: 'GitHub',
      url: 'https://github.com/',
      icon: 'github',
      ariaLabel: 'Visit Shubham Aher on GitHub',
    },
    {
      label: 'Email',
      url: 'mailto:shubhamaher32132@gmail.com',
      icon: 'mail',
      ariaLabel: 'Send email to Shubham Aher',
    },
  ],
  navItems: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Experience', path: '/experience' },
    { label: 'Projects', path: '/projects' },
    { label: 'Skills', path: '/skills' },
    { label: 'Contact', path: '/contact' },
  ],
  technologies: ['Angular', 'TypeScript', 'Node.js', 'AWS Serverless'],
};

export const EXPERIENCES: readonly Experience[] = [
  {
    id: 'exp-1',
    company: 'Capgemini',
    role: 'Associate Consultant',
    duration: '04/2026 — Present',
    startDate: 'Apr 2026',
    endDate: 'Present',
    location: 'Pune, India',
    description:
      'Leading enterprise architectural solution designs, technical consulting with Fortune 500 clients, and overseeing end-to-end full-stack solution deployments.',
    responsibilities: [
      'Responsible for gathering and analyzing requirements and developing end-to-end architectural solution designs',
      'Collaborated with enterprise clients to understand data challenges, business objectives, and technical requirements, providing project management to guarantee planned functionality delivery',
      'Assisted Technical Consultants and solution architects in high-availability cloud deployments and system integration strategies',
      'Collaborated with 10+ cross-functional teams on API governance, architecture contracts, and developer onboarding',
      'Authored comprehensive enterprise API documentation and architectural guidelines in Confluence',
      'Mentored junior engineers in API design, debugging patterns, and clean architecture practices',
    ],
    technologies: ['Angular 19', 'TypeScript', 'Node.js', 'AWS Serverless', 'BFF Architecture', 'Okta SSO', 'AEM', 'Confluence', 'Agile Scrum'],
    achievements: [
      'Spearheaded enterprise solution designs ensuring 100% compliance with financial security standards',
      'Collaborated across 10+ cross-functional teams to standardize API contracts and deployment workflows',
      'Established architectural best practices and mentored junior engineers across the delivery unit',
    ],
    keyMetrics: [
      { label: 'Cross-Functional Teams', value: '10+' },
      { label: 'Engineers Mentored', value: '2+' },
      { label: 'Client Delivery SLA', value: '100%' },
      { label: 'Cloud Availability', value: '99.99%' },
    ],
  },
  {
    id: 'exp-2',
    company: 'Capgemini',
    role: 'Senior Software Engineer',
    duration: '01/2025 — 03/2026',
    startDate: 'Jan 2025',
    endDate: 'Mar 2026',
    location: 'Pune, India',
    description:
      'Architected and scaled full-stack web applications, built BFF serverless microservices on AWS Lambda, and engineered real-time analytics platforms.',
    responsibilities: [
      'Built and scaled Angular applications using TypeScript and RxJS for enterprise automation',
      'Created reusable modular services, cutting duplicate code by 60% across the codebase',
      'Improved frontend performance with lazy loading, OnPush Change Detection, and trackBy, reducing load time by 35%',
      'Designed a Backend-for-Frontend (BFF) serverless layer using Node.js and TypeScript to support IVR clients, simplifying integrations and improving API performance',
      'Designed and deployed serverless APIs on AWS (Lambda, API Gateway, CloudWatch)',
      'Implemented real-time stock data visualization in Angular using Highcharts and WebSockets, enabling live price updates and interactive charts',
      'Developed and optimized REST APIs to solve complex client integration challenges',
      'Integrated Kore.ai chatbot solutions to enhance customer self-service workflows',
      'Supported SRE practices and production monitoring using PagerDuty and Splunk',
      'Contributed to CI/CD automation and code quality through peer reviews',
    ],
    technologies: ['Angular 17/19', 'TypeScript', 'Node.js', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'RxJS', 'Highcharts', 'WebSockets', 'Kore.ai', 'Splunk', 'PagerDuty'],
    achievements: [
      'Reduced application load time by 35% through OnPush change detection, lazy loading, and trackBy optimization',
      'Cut duplicate codebase by 60% through reusable modular service architecture',
      'Engineered and deployed high-performance BFF serverless layer supporting IVR clients',
      'Maintained 99.9% uptime with proactive SRE monitoring using PagerDuty and Splunk',
    ],
    keyMetrics: [
      { label: 'Load Time Cut', value: '-35%' },
      { label: 'Code Duplication', value: '-60%' },
      { label: 'System Uptime', value: '99.9%' },
      { label: 'API Response Time', value: '< 120ms' },
    ],
  },
  {
    id: 'exp-3',
    company: 'Capgemini',
    role: 'Software Engineer',
    duration: '04/2023 — 12/2024',
    startDate: 'Apr 2023',
    endDate: 'Dec 2024',
    location: 'Pune, India',
    description:
      'Developed responsive, data-driven web applications using Angular, TypeScript, BEM CSS architecture, and Drupal REST API integrations with a focus on UI/UX fidelity and reactive state.',
    responsibilities: [
      'Integrated Drupal REST APIs with Angular components to deliver dynamic, data-driven user interfaces',
      'Implemented BEM-based CSS architecture to create clean, scalable, and maintainable stylesheets',
      'Built Reactive Forms in Angular with custom validations, improving data accuracy and user experience',
      'Debugged and resolved API integration issues within Angular services to ensure seamless data flow',
      'Translated Figma designs into responsive web pages, ensuring UI/UX consistency across devices',
      'Developed a Proof of Concept (POC) integrating Kore.ai with Angular, showcasing chatbot capabilities for client evaluation',
    ],
    technologies: ['Angular', 'TypeScript', 'JavaScript ES6+', 'RxJS', 'Reactive Forms', 'BEM CSS', 'Drupal REST APIs', 'Figma', 'Kore.ai'],
    achievements: [
      'Successfully developed and showcased Kore.ai chatbot POC leading to full client evaluation and enterprise rollout',
      'Architected scalable BEM CSS structure ensuring responsive fidelity across all screen sizes',
      'Engineered robust Angular Reactive Forms with multi-field custom validation logic',
      'Resolved critical API integration edge-cases ensuring 100% data integrity in production',
    ],
    keyMetrics: [
      { label: 'Chatbot POC', value: 'Adopted' },
      { label: 'Figma UI Fidelity', value: '100%' },
      { label: 'Form Accuracy', value: '99.9%' },
    ],
  },
];

export const PROJECTS: readonly Project[] = [
  {
    id: 'proj-1',
    slug: 'stock-literature-management',
    name: 'Stock Literature Management',
    role: 'Full Stack Developer',
    timeline: '04/2026 — Present',
    shortDescription:
      'Enterprise platform for managing and distributing compliance-sensitive financial literature with Okta SSO and Adobe Experience Manager (AEM).',
    problem:
      'A leading financial services firm needed a modern platform to replace legacy systems for managing, tracking, and distributing compliance-sensitive financial literature to thousands of advisors with fine-grained authorization.',
    solution:
      'Developed and enhanced the Stock Literature Management platform using Angular, TypeScript, and Node.js, designing Backend-for-Frontend (BFF) services, integrating Okta Single Sign-On (SSO), and connecting Adobe Experience Manager (AEM) for dynamic content.',
    overview:
      'A mission-critical enterprise platform that digitizes literature management workflows for global financial advisors, featuring Okta SSO token management, AEM Content Fragment integration, and high-performance Angular frontend architecture.',
    responsibilities: [
      'Developed and enhanced the Stock Literature Management platform using Angular, TypeScript, and Node.js',
      'Designed and implemented Backend-for-Frontend (BFF) services and REST APIs for seamless enterprise integration',
      'Implemented Okta authentication and authorization, integrating secure Single Sign-On (SSO) and token-based access management',
      'Integrated Adobe Experience Manager (AEM) with Angular by consuming Content Fragments and Experience Fragments, and created Content Fragment Models for dynamic UI content',
    ],
    technologies: ['Angular', 'TypeScript', 'Node.js', 'BFF Services', 'REST APIs', 'Okta SSO', 'AEM', 'Content Fragments'],
    architectureHighlights: [
      'Backend-for-Frontend (BFF) aggregation pattern',
      'Okta SSO & token-based access management',
      'Adobe Experience Manager (AEM) Content & Experience Fragments',
      'Enterprise REST API integration layer',
    ],
    challenges: [
      'Managing complex authorization rules and token exchange across multiple enterprise roles',
      'Enabling business-managed dynamic and static UI content via AEM models',
    ],
    impact: [
      'Improved application usability, maintainability, and overall system performance',
      'Delivered seamless SSO authentication and secure token-based access management',
      'Empowered marketing and business teams to update live compliance content dynamically via AEM',
    ],
    featured: true,
  },
  {
    id: 'proj-2',
    slug: 'classroom-economy',
    name: 'My Classroom Economy',
    role: 'Angular Developer',
    timeline: '01/2026 — 03/2026',
    shortDescription:
      'Real-time classroom dashboard displaying live economy data for students and teachers using Angular, WebSockets, and Highcharts.',
    problem:
      'Schools needed an interactive platform to teach students financial literacy through simulated economic activities with instantaneous real-time updates.',
    solution:
      'Built a real-time classroom dashboard using Angular, WebSockets, and Highcharts to display live economy data to Student and Teacher, converting Figma designs into responsive Angular components.',
    overview:
      'An interactive educational web platform enabling real-time economic simulation in classrooms. Students track their earned economy tokens, expenses, and savings while teachers monitor class-wide progress on responsive real-time charts.',
    responsibilities: [
      'Built a real-time classroom dashboard using Angular, WebSockets, and Highcharts to display live economy data to Student and Teacher',
      'Converted Figma designs into responsive Angular components',
      'Implemented socket event handling to reflect instant data changes in the UI',
    ],
    technologies: ['Angular', 'WebSockets', 'Highcharts', 'TypeScript', 'RxJS', 'Figma', 'SCSS'],
    architectureHighlights: [
      'Bidirectional WebSocket streaming for instant economy events',
      'Interactive Highcharts data visualization',
      'Figma design token mapping to responsive components',
      'RxJS reactive state streams',
    ],
    challenges: [
      'Maintaining zero-latency state synchronization between teacher and student screens',
      'Optimizing Highcharts rendering on varied classroom devices',
    ],
    impact: [
      'Enabled real-time monitoring and improved data visibility across classrooms',
      'Delivered an interactive and highly engaging student learning experience',
    ],
    featured: true,
  },
  {
    id: 'proj-3',
    slug: 'webchat-backend',
    name: 'Webchat Platform',
    role: 'Backend Lead Engineer',
    timeline: '01/2025 — 12/2025',
    shortDescription:
      'Enterprise chatbot backend APIs supporting intent handling, session workflows, and financial operations integration on AWS.',
    problem:
      'Enterprise needed a high-performance backend to manage conversational intents, complex session states, and secure financial integrations with low latency.',
    solution:
      'Led backend development for chatbot APIs, re-architected API integrations with Kore.ai bot teams, and implemented distributed tracing with AWS X-Ray and CloudWatch.',
    overview:
      'A mission-critical conversational AI backend handling automated financial workflows, user intent resolution, and multi-turn sessions with Kore.ai and AWS serverless microservices.',
    responsibilities: [
      'Led backend development for chatbot APIs supporting intent handling, session workflows, and financial operations integration',
      'Re-architected and optimized APIs for new chatbot integrations; partnered with Kore.ai bot teams to align conversational flows',
      'Implemented monitoring and structured logging using AWS X-Ray and CloudWatch to ensure system reliability and fast issue resolution',
    ],
    technologies: ['Node.js', 'TypeScript', 'REST APIs', 'Kore.ai', 'AWS Lambda', 'AWS X-Ray', 'AWS CloudWatch', 'DynamoDB'],
    architectureHighlights: [
      'Event-driven serverless architecture on AWS Lambda',
      'Distributed tracing and structured logging with CloudWatch & X-Ray',
      'Conversational intent routing and session workflow management',
      'Kore.ai bot conversational synchronization',
    ],
    challenges: [
      'Managing high-throughput session state persistence under peak concurrent chat traffic',
      'Aligning complex conversational decision trees with core banking APIs',
    ],
    impact: [
      'Improved chatbot response time by 60–70%',
      'Substantially reduced production errors and increased system reliability for AI-driven customer interactions',
    ],
    featured: true,
  },
  {
    id: 'proj-4',
    slug: 'call-deflection-bff',
    name: 'Call Deflection Platform',
    role: 'Software Engineer',
    timeline: '06/2024 — 12/2025',
    shortDescription:
      'Backend-for-Frontend (BFF) wrapper layer over monolithic Java IVR services handling 100k calls/month with automated testing and Splunk monitoring.',
    problem:
      'High call center volumes burdened live agents, while legacy monolithic Java IVR services lacked the agility and speed needed for modern automated deflection workflows.',
    solution:
      'Designed a BFF wrapper layer over monolithic Java IVR services using Node.js and TypeScript, built reusable NPM packages, implemented comprehensive automated testing (Jest, Locust, Postman, Bruno), and monitored with Splunk and CloudWatch.',
    overview:
      'A high-throughput Backend-for-Frontend service layer that deflects customer service calls to automated self-service digital workflows, transforming customer experience and reducing telephony operational costs.',
    responsibilities: [
      'Designed a Backend-for-Frontend (BFF) wrapper layer over monolithic Java IVR services using Node.js and TypeScript, enabling scalable call-deflection workflows',
      'Built reusable NPM utilities to improve cross-team efficiency and standardize integrations',
      'Implemented unit testing (Jest), load testing (Locust), automated API validation using Postman & Bruno collections, and maintained Swagger-based API documentation',
      'Managed ENG, SAT, and PROD deployments, monitored production using Splunk and CloudWatch',
    ],
    technologies: ['Node.js', 'TypeScript', 'BFF Pattern', 'AWS Lambda', 'Splunk', 'CloudWatch', 'Jest', 'Locust', 'Postman', 'Bruno', 'Swagger'],
    architectureHighlights: [
      'Backend-for-Frontend (BFF) aggregation pattern',
      'Reusable shared NPM utility packages',
      'Automated multi-environment CI/CD deployment (ENG, SAT, PROD)',
      'Locust load testing & Jest automated unit test suites',
    ],
    challenges: [
      'Abstracting legacy Java IVR monolithic schemas without introducing latency',
      'Achieving strict SLA response times under 100k calls/month volume spikes',
    ],
    impact: [
      'Achieved 85% automation accuracy',
      'Reduced API response time by 45–50%',
      'Enabled the bot platform to seamlessly handle over 100k calls per month',
    ],
    featured: true,
  },
  {
    id: 'proj-5',
    slug: 'amaze-chatbot-frontend',
    name: 'Amaze Chatbot Frontend',
    role: 'Frontend Engineer',
    timeline: '11/2024 — 12/2024',
    shortDescription:
      'Modular Angular integration for Kore.ai chatbot with reusable component library, BEM styling, and multi-account verification.',
    problem:
      'Multiple enterprise product portals needed a standardized, high-performance chatbot UI component to embed Kore.ai conversational intelligence.',
    solution:
      'Integrated Kore.ai chatbot into Angular using NPM packages, developed reusable cross-team components, customized UI styles with BEM methodology, and tested conversational workflows.',
    overview:
      'A component library and frontend integration embedding conversational AI into enterprise applications with seamless responsiveness and custom corporate theming.',
    responsibilities: [
      'Integrated Kore.ai chatbot into Angular using NPM packages and built reusable components for cross-team adoption',
      'Customized UI styles and analyzed chatbot API flows to support updated conversation logic',
      'Tested chatbot workflows across multiple user accounts to ensure stable and accurate bot behavior',
    ],
    technologies: ['Angular', 'TypeScript', 'Kore.ai SDK', 'NPM Packages', 'SCSS', 'BEM Architecture', 'RxJS'],
    architectureHighlights: [
      'Modular Angular NPM package integration',
      'BEM-based scalable component styling',
      'Conversational intent & payload state handling',
      'Cross-account automated test validation',
    ],
    challenges: [
      'Ensuring seamless UI performance within existing heavyweight enterprise portals',
      'Customizing Kore.ai webchat SDK without breaking core library updates',
    ],
    impact: [
      'Improved UI responsiveness by ~30%',
      'Achieved 95%+ interaction accuracy',
      'Accelerated chatbot adoption across multiple internal organization units',
    ],
    featured: true,
  },
  {
    id: 'proj-6',
    slug: 'api-hub-marketplace',
    name: 'API Hub Marketplace',
    role: 'Angular Developer',
    timeline: '05/2023 — 05/2024',
    shortDescription:
      'Angular-based enterprise API marketplace dashboard integrating REST APIs, Drupal backend data, and Angular Material.',
    problem:
      'Internal engineering teams struggled to discover, configure, and onboard enterprise REST APIs across distributed legacy systems.',
    solution:
      'Developed an Angular-based API marketplace dashboard integrating REST APIs, Drupal backend data, and Angular Material with standardized BEM methodology.',
    overview:
      'A unified developer portal and API marketplace that centralizes API discovery, schema documentation, and self-service onboarding for enterprise developers.',
    responsibilities: [
      'Developed an Angular-based API marketplace dashboard integrating REST APIs, Drupal backend data, and Angular Material',
      'Standardized UI using BEM methodology and collaborated on requirement gathering and API configuration',
    ],
    technologies: ['Angular', 'Angular Material', 'TypeScript', 'Drupal REST APIs', 'BEM Architecture', 'SCSS', 'RxJS'],
    architectureHighlights: [
      'Drupal headless CMS REST API consumption',
      'Angular Material UI component framework',
      'BEM CSS methodology for maintainable styling',
      'Dynamic API documentation catalog and search',
    ],
    challenges: [
      'Synchronizing heterogeneous Drupal entity payloads with Angular reactive models',
      'Creating intuitive search and filtering across hundreds of enterprise endpoints',
    ],
    impact: [
      'Improved API discoverability across enterprise teams',
      'Significantly reduced onboarding time for internal teams and enhanced platform usability',
    ],
    featured: true,
  },
];

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    name: 'Frontend',
    icon: 'layout',
    skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'SCSS', 'RxJS', 'Signals', 'Highcharts'],
    items: [
      { name: 'Angular 21', icon: 'angular', level: 'Expert', description: 'Standalone components, Signals, OnPush architecture' },
      { name: 'TypeScript', icon: 'typescript', level: 'Expert', description: 'Strict typing, generics, advanced interfaces' },
      { name: 'JavaScript ES6+', icon: 'javascript', level: 'Advanced', description: 'Async/await, closures, functional programming' },
      { name: 'RxJS & Signals', icon: 'rxjs', level: 'Expert', description: 'Reactive state management, streams, operators' },
      { name: 'HTML5 & SCSS', icon: 'sass', level: 'Advanced', description: 'Design tokens, BEM, responsive mixins' },
      { name: 'Highcharts', icon: 'highcharts', level: 'Proficient', description: 'Interactive financial and analytics dashboards' },
    ],
  },
  {
    name: 'Backend',
    icon: 'server',
    skills: ['Node.js', 'REST APIs', 'Express', 'Serverless APIs'],
    items: [
      { name: 'Node.js', icon: 'nodejs', level: 'Advanced', description: 'Event loop, asynchronous I/O, microservices' },
      { name: 'Express.js', icon: 'express', level: 'Advanced', description: 'REST endpoints, middleware, routing' },
      { name: 'REST & GraphQL', icon: 'rest', level: 'Advanced', description: 'API contracts, pagination, error standards' },
      { name: 'Serverless APIs', icon: 'lambda', level: 'Advanced', description: 'Micro-functions, cold start optimization' },
    ],
  },
  {
    name: 'Cloud',
    icon: 'cloud',
    skills: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'CloudWatch', 'AWS X-Ray'],
    items: [
      { name: 'AWS Lambda', icon: 'lambda', level: 'Advanced', description: 'Event-driven serverless compute handlers' },
      { name: 'API Gateway', icon: 'aws', level: 'Advanced', description: 'Request validation, caching, rate limiting' },
      { name: 'Amazon DynamoDB', icon: 'dynamodb', level: 'Proficient', description: 'Single-table design, NoSQL indexes' },
      { name: 'CloudWatch & X-Ray', icon: 'cloudwatch', level: 'Proficient', description: 'Distributed tracing, metrics, alerts' },
    ],
  },
  {
    name: 'Authentication',
    icon: 'shield',
    skills: ['Okta', 'OAuth 2.0', 'OIDC', 'JWT'],
    items: [
      { name: 'Okta SSO', icon: 'okta', level: 'Advanced', description: 'Enterprise identity, role-based access (RBAC)' },
      { name: 'OAuth 2.0 & OIDC', icon: 'oauth', level: 'Advanced', description: 'PKCE flows, token exchange, scopes' },
      { name: 'JSON Web Tokens', icon: 'jwt', level: 'Advanced', description: 'Stateless auth, claims signing, verification' },
    ],
  },
  {
    name: 'Testing',
    icon: 'check-circle',
    skills: ['Jest', 'Locust', 'Postman', 'Bruno'],
    items: [
      { name: 'Jest', icon: 'jest', level: 'Advanced', description: 'Component testing, mocking, code coverage' },
      { name: 'Locust', icon: 'locust', level: 'Proficient', description: 'Performance & distributed load testing' },
      { name: 'Postman & Bruno', icon: 'postman', level: 'Advanced', description: 'Automated contract testing, environment mocks' },
    ],
  },
  {
    name: 'DevOps',
    icon: 'git-branch',
    skills: ['Git', 'GitHub', 'Splunk', 'CI/CD'],
    items: [
      { name: 'Git & GitHub', icon: 'git', level: 'Expert', description: 'Trunk-based workflow, branch protection' },
      { name: 'Splunk & CloudWatch', icon: 'splunk', level: 'Proficient', description: 'SRE log analytics & monitoring' },
      { name: 'Docker', icon: 'docker', level: 'Proficient', description: 'Containerized dev environments & builds' },
    ],
  },
  {
    name: 'AI',
    icon: 'cpu',
    skills: ['Kore.ai', 'Generative AI', 'LLM Integration', 'Prompt Engineering'],
    items: [
      { name: 'Kore.ai Platform', icon: 'ai', level: 'Advanced', description: 'Enterprise conversational NLU & bot flows' },
      { name: 'LLM & AI APIs', icon: 'openai', level: 'Proficient', description: 'OpenAI, Anthropic, RAG architectures' },
    ],
  },
];

export const QUICK_FACTS: readonly QuickFact[] = [
  { label: 'Experience', value: '3.5+ Years', icon: 'briefcase' },
  { label: 'Specialization', value: 'Angular & Node.js', icon: 'code' },
  { label: 'Cloud', value: 'AWS & Serverless', icon: 'cloud' },
  { label: 'Development', value: 'Full Stack', icon: 'layers' },
  { label: 'Applications', value: 'Enterprise', icon: 'building' },
  { label: 'Innovation', value: 'AI / GenAI', icon: 'cpu' },
];

export const PHILOSOPHY_ITEMS: readonly PhilosophyItem[] = [
  {
    title: 'Clean Architecture',
    description: 'Building maintainable systems with clear separation of concerns and well-defined boundaries.',
    icon: 'grid',
  },
  {
    title: 'Scalability',
    description: 'Designing solutions that grow gracefully under increasing load and complexity.',
    icon: 'trending-up',
  },
  {
    title: 'Performance',
    description: 'Optimizing every layer — from network requests to rendering — for the best user experience.',
    icon: 'zap',
  },
  {
    title: 'Maintainability',
    description: 'Writing code that future engineers will thank you for. Clear, documented, and testable.',
    icon: 'tool',
  },
  {
    title: 'User Experience',
    description: 'Bridging the gap between engineering excellence and intuitive, delightful interfaces.',
    icon: 'monitor',
  },
];

export const EDUCATION: readonly Education[] = [
  {
    degree: "Bachelor's of Engineering (Information & Technology)",
    institution: 'RMD Sinhgad School of Engineering',
    year: '2018 — 2022 | Pune, India',
    grade: 'CGPA: 8.09 / 10.0',
    description: 'Information Technology curriculum covering software engineering, algorithms, distributed systems, database management, and web architectures.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC) — Science',
    institution: "MVP's K.K.Wagh Arts, Science and Commerce College, Pimpalgaon (Baswant)",
    year: '2016 — 2018 | Nashik, India',
    grade: '61.15%',
    description: 'Higher Secondary Education in Science stream with Physics, Chemistry, and Mathematics.',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Janta Vidyalaya Vadali Bhoi High School',
    year: '2016 | Nashik, India',
    grade: '89.00%',
    description: 'Secondary School Certificate completed with distinction across core science and mathematics.',
  },
];

export const LANGUAGES: readonly SpokenLanguage[] = [
  { name: 'English', level: 'Professional Working Proficiency', icon: 'globe' },
  { name: 'Hindi', level: 'Full Professional Proficiency / Native', icon: 'message-circle' },
  { name: 'Marathi', level: 'Native / Mother Tongue', icon: 'heart' },
];

export const CERTIFICATIONS: readonly Certification[] = [
  { name: 'Ocean - Angular Practitioner', issuer: 'Capgemini' },
  { name: 'Ocean - Angular Beginner', issuer: 'Capgemini' },
  { name: 'GitHub Copilot for Developers', issuer: 'GitHub' },
  { name: 'Claude AI Fundamentals', issuer: 'Anthropic' },
  { name: 'Agile Software Development', issuer: 'Agile Alliance' },
];

export const PAGE_META = {
  home: {
    title: 'Shubham Aher | Software Engineer | Angular & Node.js',
    description: 'Portfolio of Shubham Aher, a Software Engineer specializing in Angular, TypeScript, Node.js, AWS and modern enterprise applications.',
  },
  about: {
    title: 'About — Shubham Aher | Software Engineer',
    description: 'Learn about Shubham Aher\'s engineering philosophy, professional experience, and technical expertise in Angular, Node.js, and cloud technologies.',
  },
  experience: {
    title: 'Experience — Shubham Aher | Software Engineer',
    description: 'Professional experience and career history of Shubham Aher, including roles at Capgemini building enterprise applications.',
  },
  projects: {
    title: 'Projects — Shubham Aher | Software Engineer',
    description: 'Featured projects by Shubham Aher including enterprise applications, AI platforms, and educational technology.',
  },
  skills: {
    title: 'Skills — Shubham Aher | Software Engineer',
    description: 'Technical skills and expertise of Shubham Aher across frontend, backend, cloud, DevOps, and AI technologies.',
  },
  contact: {
    title: 'Contact — Shubham Aher | Software Engineer',
    description: 'Get in touch with Shubham Aher for software engineering opportunities, projects, and collaborations.',
  },
} as const;
