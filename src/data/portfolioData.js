export const personalInfo = {
  name: 'Tran Quoc Toan',
  title: 'Full Stack Developer',
  roles: ['Backend Developer', 'Full Stack Developer', 'Java Engineer', 'Spring Boot Developer'],
  email: 'tranquoctoan04092004@gmail.com',
  phone: '0346818897',
  location: 'Hoai Duc, Ha Noi',
  github: 'https://github.com/Toan0409',
  linkedin: '#',
  dob: 'Sep 04, 2004',
  gpa: '3.4 / 4.0',
  university: 'Ha Noi University of Industry',
  major: 'Computer Science',
  graduationYear: '2026',
  bio: "I'm a passionate Full Stack Developer with strong expertise in Java/Spring Boot backend development and React frontend. Currently in my final year at Ha Noi University of Industry. I enjoy building scalable, efficient systems and exploring new technologies — from payment integrations to AI features.",
  shortBio:
    'A dedicated Backend Developer building scalable systems with Java, Spring Boot, and modern web technologies. Always learning, always shipping.',
  cvPath: '/CV_TranQuocToan.pdf',
}

export const stats = [
  { label: 'Projects Built', value: '6+' },
  { label: 'GPA', value: '3.4/4' },
  { label: 'Courses Completed', value: '2' },
  { label: 'Commits on GitHub', value: '100+' },
]

export const strengths = [
  {
    icon: '🚀',
    title: 'Fast Learner',
    description: 'Quickly pick up new frameworks and technologies through hands-on projects and self-study.',
  },
  {
    icon: '🔧',
    title: 'Problem Solver',
    description: 'Strong analytical mindset — breaking complex challenges into clean, maintainable solutions.',
  },
  {
    icon: '🤝',
    title: 'Team Player',
    description: 'Effective communicator and collaborator, comfortable in agile development environments.',
  },
  {
    icon: '💡',
    title: 'Innovation Driven',
    description: 'Passionate about creating value through technology — from APIs to AI integrations.',
  },
]

export const skills = {
  frontend: [
    { name: 'React', level: 75 },
    { name: 'HTML / CSS', level: 85 },
    { name: 'Bootstrap', level: 80 },
    { name: 'JavaScript', level: 72 },
    { name: 'JSP / Thymeleaf', level: 70 },
  ],
  backend: [
    { name: 'Java', level: 85 },
    { name: 'Spring Boot', level: 82 },
    { name: 'Spring Security', level: 78 },
    { name: 'Spring Data JPA', level: 80 },
    { name: 'REST API Design', level: 83 },
    { name: 'Python', level: 62 },
  ],
  database: [
    { name: 'MySQL', level: 80 },
    { name: 'Redis', level: 68 },
  ],
  devops: [
    { name: 'Git / GitHub', level: 82 },
    { name: 'Maven', level: 75 },
    { name: 'IntelliJ IDEA', level: 88 },
    { name: 'VS Code', level: 80 },
  ],
}

export const techBadges = [
  'Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA',
  'React', 'JavaScript', 'HTML', 'CSS', 'Bootstrap',
  'MySQL', 'Redis', 'JWT', 'REST API',
  'Maven', 'Git', 'GitHub', 'VNPAY', 'TMDb API',
]

export const projects = [
  {
    id: 1,
    title: 'Cinema Booking System',
    period: 'Mar 2026 – Present',
    role: 'Fullstack Developer',
    description:
      'A production-grade cinema booking platform with real-time seat locking, payment gateway, and automated movie data from TMDb API.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'Redis', 'VNPAY', 'React', 'TMDb API'],
    features: [
      'Scalable MySQL schema for movies, showtimes & bookings',
      'JWT + RBAC with Spring Security (Admin / User roles)',
      'Redis distributed locking for concurrent seat reservation',
      'VNPAY payment gateway with callback processing',
      'Auto-populate movie data via TMDb API integration',
    ],
    github: 'https://github.com/Toan0409/movie-booking-springboot',
    githubFrontend: 'https://github.com/Toan0409/movie-booking-ui',
    demo: null,
    gradient: 'from-blue-600 via-indigo-600 to-purple-700',
    icon: '🎬',
    highlight: true,
  },
  {
    id: 2,
    title: 'Laptopshop E-Commerce',
    period: 'Sep 2025 – Dec 2025',
    role: 'Backend Developer',
    description:
      'Full-featured laptop e-commerce website with MVC architecture, multiple payment methods, AI chatbot, and CSV data processing.',
    tech: ['Java', 'Spring Boot', 'Spring MVC', 'JPA', 'MySQL', 'VNPay', 'Google Gemini AI', 'Maven'],
    features: [
      'MVC architecture with service layer & JPA repositories',
      'User auth, order tracking & product management',
      'VNPay & QRCode payment integration',
      'Google Gemini AI chatbot integration',
      'Bulk data import from CSV files',
    ],
    github: 'https://github.com/Toan0409/gobread',
    githubFrontend: null,
    demo: null,
    gradient: 'from-purple-600 via-violet-600 to-indigo-700',
    icon: '💻',
    highlight: false,
  },
  {
    id: 3,
    title: 'EazyStore Website',
    period: '2025',
    role: 'Fullstack Developer',
    description:
      'Modern sticker e-commerce store with a React SPA frontend and Spring Boot REST API backend connected to MySQL.',
    tech: ['Spring Boot', 'React', 'MySQL', 'Spring Security', 'REST API'],
    features: [
      'Single-page React frontend',
      'Spring Boot RESTful API backend',
      'MySQL database with JPA',
      'Spring Security authentication',
    ],
    github: 'https://github.com/Toan0409/sticker-store-react-springboot',
    githubFrontend: null,
    demo: null,
    gradient: 'from-cyan-500 via-teal-500 to-emerald-600',
    icon: '🛍️',
    highlight: false,
  },
  {
    id: 4,
    title: 'Microservices with Spring Cloud',
    period: '2025',
    role: 'Backend Developer',
    description:
      'Exploration of microservices patterns — service discovery, API gateway, and inter-service communication with Spring Cloud.',
    tech: ['Java', 'Spring Boot', 'Spring Cloud', 'Microservices', 'Maven'],
    features: [
      'Service discovery with Eureka',
      'API Gateway routing',
      'Inter-service REST communication',
      'Config server setup',
    ],
    github: 'https://github.com/Toan0409',
    githubFrontend: null,
    demo: null,
    gradient: 'from-orange-500 via-rose-500 to-pink-600',
    icon: '⚙️',
    highlight: false,
  },
]

export const experiences = [
  {
    id: 1,
    type: 'education',
    title: 'B.Sc. Computer Science',
    organization: 'Ha Noi University of Industry',
    period: '2022 – 2026',
    current: false,
    description: 'Studying software engineering, algorithms, data structures, databases, and web development.',
    tags: ['GPA 3.4/4', 'Computer Science', 'Software Engineering'],
  },
  {
    id: 2,
    type: 'project',
    title: 'Cinema Booking System',
    organization: 'Personal Project',
    period: 'Mar 2026 – May 2026',
    current: true,
    description: 'Building a full-stack cinema platform with Spring Boot, Redis, VNPAY, and React.',
    tags: ['Fullstack', 'Spring Boot', 'React', 'Redis'],
  },
  {
    id: 3,
    type: 'course',
    title: 'Java Fullstack: Spring Boot & React',
    organization: 'Udemy',
    period: 'Sep 2025 – Dec 2025',
    current: false,
    description: 'Comprehensive course on building full-stack applications with Spring Boot backend and React frontend.',
    tags: ['Spring Boot', 'React', 'Full Stack'],
  },
  {
    id: 4,
    type: 'project',
    title: 'Laptopshop E-Commerce',
    organization: 'Personal Project',
    period: 'Sep 2025 – Dec 2025',
    current: false,
    description: 'Developed a feature-rich e-commerce backend with payment integration and AI capabilities.',
    tags: ['Backend', 'VNPay', 'Gemini AI'],
  },
  {
    id: 5,
    type: 'course',
    title: 'Spring MVC Complete Course',
    organization: 'Udemy',
    period: 'Jun 2025 – Sep 2025',
    current: false,
    description: 'Deep dive into Spring MVC, REST API design, security, and JPA/Hibernate integration.',
    tags: ['Spring MVC', 'REST API', 'JPA'],
  },
]
