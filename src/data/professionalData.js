/* ============================================================
   PROFESSIONAL PORTFOLIO DATA
   Easily update your projects, skills, education, certifications,
   and experience entries here.
   ============================================================ */

export const PROFILE_INFO = {
  name: 'Riva Baig',
  tagline: 'Building with Curiosity. Creating with Purpose.',
  subtitle: 'Artist · Computer Science Student · Creative Technologist',
  bio: `An artist by instinct, a technologist by curiosity. I explore the intersection of creativity, technology, and visual storytelling — constantly creating, learning, and building things that reflect the way I see the world.`,
  detailedBio: [
    `I am a Computer Science undergraduate with a deep intellectual curiosity for how software systems operate under the hood — and crucially, how they defend against vulnerabilities. My academic journey has led me into the discipline of cybersecurity, with dedicated focus on information security, threat modeling, security awareness, and resilient application engineering.`,
    `What distinguishes my perspective is the integration of visual creativity with technical discipline. Having cultivated an extensive background in digital and traditional art, I approach system architecture, API design, and user interfaces with rare dual fluency: mathematical logic on one side, intuitive human psychology on the other.`,
    `Whether developing defensive Python tooling, architecting secure data stores, or collaborating in fast-paced hackathons like Model Wars at Manipal University, I prioritize craft, continuous self-education, and principled engineering.`,
  ],
  education: {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Mumbai University Affiliated College',
    timeline: '2023 — 2027 (Expected)',
    status: 'Currently Pursuing',
    highlights: [
      'Focus areas: Information Security, Systems Architecture, Data Structures & Algorithms',
      'Active participant in technical symposiums, research circles, and competitive coding hackathons',
      'Dean’s List / Academic Distinction standing across core foundational computer science curricula',
    ],
  },
  socials: {
    email: 'hello@rivabaig.com',
    github: 'https://github.com/rivabaig',
    linkedin: 'https://linkedin.com/in/rivabaig',
    instagram: 'https://instagram.com/rivabaig',
    location: 'Mumbai, India',
    cvUrl: '/assets/Riva_Baig_CV.pdf',
  },
};

export const SKILL_CATEGORIES = [
  {
    category: 'Programming',
    description: 'Foundational languages for systems, scripting, and web interfaces',
    skills: [
      { name: 'Python', level: 'Advanced', highlight: true },
      { name: 'Java', level: 'Intermediate', highlight: false },
      { name: 'JavaScript (ES6+)', level: 'Proficient', highlight: true },
      { name: 'HTML5', level: 'Advanced', highlight: false },
      { name: 'CSS3 / Modern CSS', level: 'Advanced', highlight: true },
    ],
  },
  {
    category: 'Cybersecurity',
    description: 'Defensive principles, risk governance, and secure protocol design',
    skills: [
      { name: 'Information Security', level: 'Core Focus', highlight: true },
      { name: 'Network Security', level: 'Proficient', highlight: true },
      { name: 'Security Awareness', level: 'Practitioner', highlight: false },
      { name: 'Governance, Risk & Compliance (GRC)', level: 'Frameworks', highlight: true },
      { name: 'Vulnerability Assessment', level: 'Applied', highlight: false },
    ],
  },
  {
    category: 'Tools & Technologies',
    description: 'Modern development, database systems, and framework ecosystems',
    skills: [
      { name: 'Git & GitHub', level: 'Advanced', highlight: true },
      { name: 'VS Code', level: 'Primary IDE', highlight: false },
      { name: 'FastAPI', level: 'Proficient', highlight: true },
      { name: 'Flask', level: 'Intermediate', highlight: false },
      { name: 'MongoDB', level: 'Database', highlight: true },
      { name: 'RESTful API Architecture', level: 'Applied', highlight: false },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'cybershield',
    title: 'CyberShield',
    subtitle: 'Automated Security Assessment & Vulnerability Auditing Toolkit',
    tag: 'Cybersecurity · Python',
    year: '2024',
    description:
      'A modular security auditing and reconnaissance suite built in Python. Features automated surface vulnerability scanning, SSL/TLS certificate health checks, open port analysis, and actionable remediation reports formatted for both technical administrators and compliance auditors.',
    technologies: ['Python 3', 'Sockets & Network Protocols', 'Regex Engine', 'Cryptography', 'CLI Architecture'],
    keyFeatures: [
      'Automated port probing and security header validation',
      'Configurable vulnerability severity weighting and CSV/JSON reporting',
      'Built with zero heavy external dependencies for lightweight portable deployment',
    ],
    github: 'https://github.com/rivabaig/cybershield',
    demo: '#',
    status: 'Active Development',
    gradient: 'linear-gradient(135deg, #171518 0%, #641D35 60%, #29262A 100%)',
  },
  {
    id: 'securefin',
    title: 'SecureFin',
    subtitle: 'Encrypted Personal Financial Intelligence & Asset Ledger',
    tag: 'Fintech · Full-Stack Security',
    year: '2024',
    description:
      'A personal finance management web application engineered with defensive architecture at its core. Employs AES-256 field-level data encryption, JWT authentication with strict cookie policies, rate limiting, and an intuitive dashboard analyzing spending velocity and savings goals.',
    technologies: ['FastAPI', 'Python', 'MongoDB', 'JWT / Auth', 'Tailored UI', 'RESTful API'],
    keyFeatures: [
      'Field-level encryption for sensitive monetary records before database insertion',
      'Secure token lifecycle management with refresh rotations and brute-force defenses',
      'Interactive financial analytics visualizers with high-contrast editorial styling',
    ],
    github: 'https://github.com/rivabaig/securefin',
    demo: '#',
    status: 'Completed Prototype',
    gradient: 'linear-gradient(135deg, #29262A 0%, #801C38 60%, #171518 100%)',
  },
  {
    id: 'gymcore-crm',
    title: 'GymCore CRM',
    subtitle: 'Membership Intelligence & Studio Operations Platform',
    tag: 'SaaS · Full-Stack Platform',
    year: '2023',
    description:
      'An end-to-end customer relationship and facility management system tailored for boutique fitness studios. Streamlines recurring member subscriptions, trainer scheduling, automated attendance logging, and client retention analytics within a clean, distraction-free interface.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Modern CSS', 'Chart.js'],
    keyFeatures: [
      'Role-based access control (RBAC) separating studio admins, trainers, and members',
      'Real-time class booking ledger preventing double-booking race conditions',
      'Actionable churn warning alerts powered by client attendance frequency metrics',
    ],
    github: 'https://github.com/rivabaig/gymcore-crm',
    demo: '#',
    status: 'Deployed Case Study',
    gradient: 'linear-gradient(135deg, #641D35 0%, #9D243B 50%, #171518 100%)',
  },
  {
    id: 'creative-canvas',
    title: 'Aesthetic Generative Engine',
    subtitle: 'Algorithmic Visual Storytelling & Parametric SVG Generator',
    tag: 'Creative Tech · Generative Code',
    year: '2024',
    description:
      'A generative art playground bridging computational logic and editorial fine art. Generates high-resolution vector patterns, flow fields, and harmonic chromatic distributions exportable for print media and web design installations.',
    technologies: ['JavaScript ES6+', 'HTML5 Canvas API', 'Perlin Noise', 'SVG Vectorization', 'Math Formulations'],
    keyFeatures: [
      'Mathematical parameter modulation for real-time generative curves and color gradients',
      'One-click high-DPI lossless vector rendering suitable for large-format physical gallery prints',
      'Harmonized with the Riva Baig signature burgundy and lavender-grey chromatic scale',
    ],
    github: 'https://github.com/rivabaig/generative-canvas',
    demo: '#',
    status: 'Ongoing Exploration',
    gradient: 'linear-gradient(135deg, #801C38 0%, #B68E9C 60%, #29262A 100%)',
  },
];

export const TIMELINE_EXPERIENCE = [
  {
    id: 'exp-1',
    year: '2024',
    title: 'Model Wars Hackathon',
    organization: 'Manipal University',
    role: 'Competitor / Security & Model Architecture Lead',
    description:
      'Collaborated within an intensive competitive setting at Manipal University, conceptualizing and deploying machine learning models under strict time limits. Led data pipeline sanitization, adversarial robustness checks, and presentation deck design.',
    tags: ['Machine Learning', 'Hackathon', 'Competitive Engineering', 'Adversarial Defense'],
  },
  {
    id: 'exp-2',
    year: '2023 — Present',
    title: 'Cybersecurity & GRC Independent Research',
    organization: 'Self-Directed Academic Study',
    role: 'Researcher & Security Practitioner',
    description:
      'Engaging in structured deep dives into information security fundamentals, ISO/IEC 27001 control domains, NIST cybersecurity frameworks, threat modeling, and defensive network posture validation.',
    tags: ['GRC', 'Network Security', 'NIST', 'Risk Assessment', 'Threat Modeling'],
  },
  {
    id: 'exp-3',
    year: '2023 — Present',
    title: 'B.Sc. in Computer Science Program',
    organization: 'Mumbai University Affiliated College',
    role: 'Undergraduate Student',
    description:
      'Mastering theoretical and practical foundations of computer science: memory architecture, algorithm optimization, operating system kernels, relational database normal forms, and distributed network models.',
    tags: ['Computer Science', 'Algorithms', 'Databases', 'Operating Systems'],
  },
  {
    id: 'exp-4',
    year: '2023 — 2024',
    title: 'Open Source Security Tools & Utility Authoring',
    organization: 'GitHub Ecosystem',
    role: 'Open-Source Contributor',
    description:
      'Published open-source Python scripts and educational write-ups breaking down common authentication pitfalls, secure password hashing benchmarks, and defensive API token practices.',
    tags: ['Python', 'Open Source', 'Security Education', 'Git'],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-1',
    title: 'Information Security Fundamentals',
    issuer: 'Authorized Professional Courseware (Placeholder)',
    year: '2024',
    credentialId: 'ISF-9824-RB',
    description: 'Comprehensive grounding in confidentiality, integrity, availability (CIA triad), cryptography, and defensive controls.',
  },
  {
    id: 'cert-2',
    title: 'Python for Security & Scripting',
    issuer: 'Industry Certification Body (Placeholder)',
    year: '2024',
    credentialId: 'PSS-5412-RB',
    description: 'Advanced Python programming for automated port auditing, log parsing, socket communication, and forensic utility authoring.',
  },
  {
    id: 'cert-3',
    title: 'Web Systems Architecture & Secure Protocols',
    issuer: 'Computer Science Technical Institute (Placeholder)',
    year: '2023',
    credentialId: 'WSA-3190-RB',
    description: 'Standards covering TLS/SSL negotiation, CORS/CSP policy enforcement, token validation, and defense against OWASP Top 10 vulnerabilities.',
  },
];

