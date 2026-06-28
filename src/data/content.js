export const profile = {
  name: 'Zainab Murtaza',
  role: 'Full-Stack Developer',
  heroHeadline: 'I build digital products that feel as good as they work.',
  tagline:
    'I work across the stack — from interfaces people enjoy using to the APIs and databases that keep them running. Currently open to full-time and contract roles.',
  location: 'Available for remote work',
  email: 'saadmurtazamlik.com',
  github: 'https://github.com/Zainab090',
  githubUsername: 'Zainab090',
  linkedin: 'https://www.linkedin.com/in/zainab-murtaza-902046325/',
  resumeUrl: '/Resume.pdf',
};

export const credentials = [
  { value: '3+', label: 'Years experience' },
  { value: '20+', label: 'PoC' },
  { value: '8', label: 'Production stacks' },
 
];

// Used for animated proficiency bars. Keep values 0-100.
export const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 88 },
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'HTML5 & CSS3', level: 92 },
      { name: 'Vite', level: 85 },
      { name: 'Redux', level: 80 },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', level: 90 },
      { name: 'Express', level: 90 },
      { name: 'REST APIs', level: 92 },
      { name: 'JWT Auth', level: 85 },
      { name: 'Python', level: 75 },
      { name: 'GraphQL', level: 70 },
    ],
  },
  {
    category: 'Data',
    items: [
      { name: 'MongoDB', level: 88 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'Redis', level: 72 },
      { name: 'Mongoose', level: 85 },
      { name: 'Prisma', level: 70 },
    ],
  },
  {
    category: 'Tooling',
    items: [
      { name: 'Git & GitHub', level: 95 },
      { name: 'Docker', level: 78 },
      { name: 'CI/CD', level: 75 },
      { name: 'Jest', level: 80 },
      { name: 'Linux', level: 82 },
      { name: 'AWS basics', level: 65 },
    ],
  },
];

export const projects = [

  {
    id: 'proj-01',
    name: 'Clone of Lucky Petroleum',
    description:
      'A full-stack MERN web application inspired by a modern petroleum management platform. It includes secure authentication, fuel product management, customer inquiries, an admin dashboard, and a responsive interface, providing an efficient solution for managing petroleum services online.',
    stack: ['Next.js', 'Mongo db', 'Node.js', 'Express'],
    github: 'https://github.com/Zainab090/Lucky_Petroleum_Website',
    live: 'https://frontend-repo-puce-three.vercel.app/',
    image: '/projects/Lucky.png',
    status: 'Deployed',
    featured: true,
    gradient: ['#22D3EE', '#7C3AED'],
  },
    {
    id: 'proj-02',
    name: 'Comfort Sofa Website',
    description:
      'A modern full-stack furniture e-commerce application built with Next.js, Node.js, Express.js, and Sanity CMS. It features a responsive storefront, dynamic product catalog, secure backend APIs, content management through Sanity, and an optimized shopping experience across all devices.',
    stack: ['Next.js', 'Node.js', 'Sanity', 'Express'],
    github: 'https://github.com/Zainab090/final-hackathon-3',
    live: 'https://final-hackathon-3-mu.vercel.app/',
    image: '/projects/Comforty.png', // <-- Screenshot
    status: 'Deployed',
    featured: true,
    gradient: ['#7C3AED', '#EC4899'],
  },
  {
    id: 'proj-03',
    name: 'Physical AI textbook',
    description:
      'A documentation website for **Physical AI** built with Docusaurus using a spec-driven development approach. It provides well-structured technical documentation, organized learning resources, versioned content, and a responsive interface designed for developers and AI enthusiasts.',
    stack: ['Python', 'FastAPI', 'Redis'],
    github: 'https://github.com/Zainab090/my-docusaurus',
    live: 'https://my-docusaurus-one.vercel.app/',
    image: '/projects/AI.png',
    status: 'Deployed',
    featured: false,
    gradient: ['#F97316', '#EC4899'],
  },
];

export const experience = [
  {
    period: "Jun 2025 – Present",
    role: "Freelance Full Stack Developer",
    company: "Fiverr",
    points: [
      "Currently developing a full-stack MERN application for an international client from requirements gathering to production deployment.",
      "Building responsive React.js interfaces, secure REST APIs with Node.js and Express.js, and managing MongoDB databases.",
      "Collaborating directly with the client, implementing feedback, fixing bugs, and delivering features on schedule.",
      "Deploying applications using Vercel, Bonto, and MongoDB Atlas while ensuring performance, scalability, and security."
    ]
  },
  {
    period: "2023 – Present",
    role: "Full Stack Developer",
    company: "Self-Employed",
    points: [
      "3+ years of hands-on experience building modern web applications using the MERN stack.",
      "Developed responsive, scalable, and user-friendly applications with React.js, Node.js, Express.js, and MongoDB.",
      "Integrated authentication, REST APIs, dashboards, payment systems, and third-party services into production-ready projects.",
      "Focused on writing clean, maintainable code and following best practices for performance and scalability."
    ]
  }
];

export const testimonials = [
  {
    quote:
      "I've collaborated with Zainab on several development tasks and have always been impressed by his reliability and attention to detail. He communicates well and consistently delivers high-quality work.",
    name: "Javeria",
    role: "Software Engineer",
  },
  {
    quote:
      "Zainab has strong MERN stack skills and is someone I can rely on when tackling challenging development problems. He's dedicated, professional, and always focused on building practical solutions.",
    name: "Muhammad",
    role: "Software Engineer",
  },
];

