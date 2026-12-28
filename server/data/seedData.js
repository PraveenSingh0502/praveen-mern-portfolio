export const seedProfile = {
  slug: 'primary',
  name: 'Praveen Singh',
  role: 'Full-Stack / MERN Stack Software Developer',
  yearsExperience: '3+',
  typingRoles: [
    'MERN Stack Developer',
    'Full-Stack Software Engineer',
    'React & Next.js Specialist',
    'SaaS & API Architect',
  ],
  location: 'Indore, Madhya Pradesh, India',
  availability: 'Open to Remote & On-site Roles',
  email: 'psinghpatel1997@gmail.com',
  phone: '+91 70677-60463',
  whatsappNumber: '917067760463',
  linkedinUrl: 'https://www.linkedin.com/in/praveen-singh-6765a2239/',
  githubUrl: '',
  summary:
    'Results-driven Full Stack Developer with 3+ years of experience designing, developing, and deploying scalable, responsive web applications and SaaS platforms. Experienced in building modern interfaces with React.js, Next.js, and TypeScript, and engineering secure RESTful APIs with Node.js, NestJS, and Express.js backed by PostgreSQL, MongoDB, Prisma ORM, Redis, and AWS.',
  resumeUrl: '',
  avatarUrl: '',
  avatarPublicId: '',
};

export const seedSkills = [
  // Frontend
  { name: 'React.js', category: 'Frontend', icon: 'Atom', order: 1 },
  { name: 'Next.js', category: 'Frontend', icon: 'Globe', order: 2 },
  { name: 'TypeScript', category: 'Frontend', icon: 'FileCode2', order: 3 },
  { name: 'JavaScript (ES6+)', category: 'Frontend', icon: 'Braces', order: 4 },
  { name: 'Redux', category: 'Frontend', icon: 'Layers', order: 5 },
  { name: 'HTML5', category: 'Frontend', icon: 'Layout', order: 6 },
  { name: 'CSS3', category: 'Frontend', icon: 'Palette', order: 7 },
  { name: 'Tailwind CSS', category: 'Frontend', icon: 'Wind', order: 8 },
  { name: 'Material UI', category: 'Frontend', icon: 'Component', order: 9 },
  { name: 'Ant Design', category: 'Frontend', icon: 'Boxes', order: 10 },

  // Backend
  { name: 'Node.js', category: 'Backend', icon: 'Server', order: 1 },
  { name: 'Express.js', category: 'Backend', icon: 'Route', order: 2 },
  { name: 'NestJS', category: 'Backend', icon: 'Shield', order: 3 },
  { name: 'RESTful APIs', category: 'Backend', icon: 'Webhook', order: 4 },
  { name: 'JWT Authentication', category: 'Backend', icon: 'KeyRound', order: 5 },
  { name: 'Role-Based Access Control (RBAC)', category: 'Backend', icon: 'Lock', order: 6 },

  // Databases & Caching
  { name: 'MongoDB', category: 'Databases & Caching', icon: 'Database', order: 1 },
  { name: 'PostgreSQL', category: 'Databases & Caching', icon: 'HardDrive', order: 2 },
  { name: 'SQL', category: 'Databases & Caching', icon: 'Table2', order: 3 },
  { name: 'Prisma ORM', category: 'Databases & Caching', icon: 'GitBranch', order: 4 },
  { name: 'Redis', category: 'Databases & Caching', icon: 'Zap', order: 5 },

  // Cloud, DevOps & Tools
  { name: 'AWS', category: 'Cloud, DevOps & Tools', icon: 'Cloud', order: 1 },
  { name: 'Git', category: 'Cloud, DevOps & Tools', icon: 'GitCommitHorizontal', order: 2 },
  { name: 'GitHub', category: 'Cloud, DevOps & Tools', icon: 'Github', order: 3 },
  { name: 'Postman', category: 'Cloud, DevOps & Tools', icon: 'Send', order: 4 },
  { name: 'CI/CD', category: 'Cloud, DevOps & Tools', icon: 'Workflow', order: 5 },
  { name: 'Cloudinary', category: 'Cloud, DevOps & Tools', icon: 'Image', order: 6 },
  { name: 'Render', category: 'Cloud, DevOps & Tools', icon: 'Rocket', order: 7 },
  { name: 'Cursor', category: 'Cloud, DevOps & Tools', icon: 'Terminal', order: 8 },
  { name: 'Windsurf', category: 'Cloud, DevOps & Tools', icon: 'Sparkles', order: 9 },
  { name: 'GitHub Copilot', category: 'Cloud, DevOps & Tools', icon: 'Bot', order: 10 },
];

export const seedExperiences = [
  {
    role: 'Software Developer',
    company: 'SMT Labs Private Limited',
    location: 'Indore, India',
    period: 'Present',
    description:
      'Developing enterprise admin portal modules, global transaction dashboards, and scalable web interfaces.',
    highlights: [
      'Architecting modular enterprise admin portal dashboards for global operations.',
      'Building real-time transaction monitoring views with responsive, accessible UI patterns.',
      'Collaborating closely with backend and product teams to optimize API integration and data rendering.',
    ],
    current: true,
    order: 1,
  },
  {
    role: 'Software Developer',
    company: 'Leo Coders Private Limited',
    location: 'Indore, India',
    period: 'May 2025 – Early 2026',
    description:
      'Built and deployed the React.js frontend and role-based workflows for the RemodeHub SaaS platform.',
    highlights: [
      'Delivered responsive React.js modules and role-based access workflows across the SaaS platform.',
      'Integrated RESTful backend endpoints with robust client-side state and error handling.',
      'Improved dashboard maintainability through reusable UI components and clean architecture.',
    ],
    current: false,
    order: 2,
  },
  {
    role: 'Frontend / Software Developer',
    company: 'Systematic Infotech',
    location: 'Indore, India',
    period: 'June 2024 – Nov 2025',
    description:
      'Architected scalable UI components for SaaS platforms from Figma designs and integrated complex REST APIs.',
    highlights: [
      'Translated pixel-accurate Figma design systems into reusable React/TypeScript components.',
      'Integrated complex, paginated REST APIs with optimistic updates and clean loading states.',
      'Ensured cross-browser compatibility and mobile-first performance across production apps.',
    ],
    current: false,
    order: 3,
  },
  {
    role: 'Software Developer',
    company: 'Varnet Solutions Pvt. Ltd.',
    location: 'Indore, India',
    period: 'Jan 2023 – May 2024',
    description:
      'Developed secure JWT authentication systems and enhanced UI/UX workflows, improving user engagement by 20%.',
    highlights: [
      'Engineered end-to-end JWT authentication and role-based authorization modules.',
      'Refactored key user journeys and UI/UX flows, increasing user engagement by 20%.',
      'Built REST APIs with Node.js and Express.js supporting core customer-facing features.',
    ],
    current: false,
    order: 4,
  },
];

export const seedProjects = [
  {
    title: 'RemodeHub SaaS Platform',
    description:
      'Scalable SaaS platform with a modern React.js frontend, granular role-based permissions, streamlined workflows, and robust REST API integrations built for production teams.',
    techStack: ['React.js', 'TypeScript', 'Redux', 'RESTful APIs', 'RBAC', 'Tailwind CSS'],
    category: 'SaaS Platform',
    liveUrl: 'https://remodehub.com',
    githubUrl: '',
    imageUrl: '',
    cloudinaryPublicId: '',
    featured: true,
    order: 1,
  },
  {
    title: 'AuthDev Authentication System',
    description:
      'Secure full-stack authentication and authorization platform featuring JWT token lifecycles, role-based access control (RBAC), protected routing, and modular Express APIs.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'JWT', 'MongoDB', 'RBAC'],
    category: 'Security & Auth',
    liveUrl: 'https://authdev.varnetsolutions.in',
    githubUrl: '',
    imageUrl: '',
    cloudinaryPublicId: '',
    featured: true,
    order: 2,
  },
  {
    title: 'Global Transactions Leverage Admin',
    description:
      'Enterprise administration dashboard and transaction management portal engineered for monitoring global operations, analytics, user controls, and structured reporting.',
    techStack: ['React.js', 'TypeScript', 'Ant Design', 'RESTful APIs', 'Enterprise UI'],
    category: 'Admin Portal',
    liveUrl: 'https://admin.globaltransactionsleverage.com/',
    githubUrl: '',
    imageUrl: '',
    cloudinaryPublicId: '',
    featured: true,
    order: 3,
  },
  {
    title: 'OneVibe AI Admin',
    description:
      'AI platform management dashboard and operational workflow interface featuring clean data visualizations, moderation tooling, and scalable modular React architecture.',
    techStack: ['React.js', 'Next.js', 'Tailwind CSS', 'RESTful APIs', 'Node.js'],
    category: 'AI Platform',
    liveUrl: 'https://admin.onevibe.ai',
    githubUrl: '',
    imageUrl: '',
    cloudinaryPublicId: '',
    featured: true,
    order: 4,
  },
  {
    title: 'Walit Admin Portal',
    description:
      'Full-stack administrative and user management system designed with secure login workflows, permission-aware views, and high-clarity data management tables.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'Material UI', 'JWT', 'PostgreSQL'],
    category: 'Admin Portal',
    liveUrl: 'https://myadmin.walit.in/login',
    githubUrl: '',
    imageUrl: '',
    cloudinaryPublicId: '',
    featured: true,
    order: 5,
  },
];
