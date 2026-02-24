import { type GitHubRepo } from '../hooks/useGitHubRepos'

export const PROFILE = {
  name: 'Arul Selvan K M',
  role: 'Computer Science Engineering Student | Full Stack Developer | AI Enthusiast',
  cgpa: '8.0',
  tagline: 'Building Intelligent Systems that Solve Real-World Problems',
}

export const HERO_ROLES = [
  'Full Stack Developer',
  'AI Enthusiast',
  'Problem Solver',
  'Future-ready Engineer',
]

export const SKILL_CATEGORIES = [
  {
    label: 'Languages',
    items: ['Python', 'Java', 'C'],
  },
  {
    label: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    label: 'Backend',
    items: ['Spring Boot', 'Node.js'],
  },
  {
    label: 'Database',
    items: ['MySQL'],
  },
  {
    label: 'Tools',
    items: ['Git', 'GitHub', 'IntelliJ', 'Maven', 'Postman', 'AWS'],
  },
  {
    label: 'Domains',
    items: ['Java Full Stack', 'Machine Learning', 'Data Analytics'],
  },
]

export const EXPERIENCE = [
  {
    company: 'Yaazh Tech Pvt Ltd',
    role: 'Frontend Developer Intern (Java Full Stack Development)',
    project: 'Bank Management System',
    period: 'Internship',
    responsibilities: [
      'Developed responsive UI using React.js',
      'Integrated Spring Boot REST APIs',
      'Provided backend support using Node.js',
      'Handled database operations with MySQL',
      'Explored cloud basics using AWS',
      'Tested APIs with Postman',
      'Used IntelliJ and Maven for development workflows',
      'Version control and collaboration with Git and GitHub',
    ],
    techStack: [
      'React.js',
      'Spring Boot',
      'Node.js',
      'MySQL',
      'AWS',
      'Postman',
      'IntelliJ',
      'Maven',
      'Git',
      'GitHub',
    ],
  },
]

export const PROJECTS = [
  {
    title: 'Freelancing Platform',
    description:
      'AI-driven job matching platform that connects freelancers with clients using intelligent recommendations and secure transaction workflows.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'AI Matching'],
    github: 'https://github.com/ARULSELVANMAHALINGAM', // replace with specific repo if available
  },
  {
    title: 'Bank Account Management System',
    description:
      'End-to-end Java full stack banking solution with AI-based fraud detection and secure OTP authentication for transactions.',
    tech: ['Java', 'Spring Boot', 'React', 'MySQL', 'AI Fraud Detection'],
    github: 'https://github.com/ARULSELVANMAHALINGAM', // replace with specific repo if available
  },
  {
    title: 'Plantar Wart Treatment Prediction System',
    description:
      'AI-based healthcare tool that predicts optimal treatment options for plantar warts using clinical data.',
    tech: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn'],
    github: 'https://github.com/ARULSELVANMAHALINGAM/WART_SAFL',
  },
  {
    title: 'Medication Reminder System',
    description:
      'DBMS-based system that reminds patients about medication schedules and dosage using notifications.',
    tech: ['MySQL', 'PHP / React', 'Notification Engine'],
    github: 'https://github.com/ARULSELVANMAHALINGAM', // replace with specific repo if available
  },
  {
    title: 'Pet Care Management System',
    description:
      'Application for tracking pet health, vaccinations, and appointments with reminder support.',
    tech: ['Java', 'MySQL', 'Swing / Web UI'],
    github: 'https://github.com/ARULSELVANMAHALINGAM', // replace with specific repo if available
  },
  {
    title: 'Visitor Management System',
    description:
      'Secure visitor registration and tracking system suitable for offices and institutions.',
    tech: ['React', 'Node.js', 'MySQL'],
    github: 'https://github.com/ARULSELVANMAHALINGAM/vistitor-management-system',
  },
  {
    title: '2048 Game',
    description:
      'Classic 2048 puzzle game implemented in Python with Tkinter UI and score tracking.',
    tech: ['Python', 'Tkinter'],
    github: 'https://github.com/ARULSELVANMAHALINGAM/2048-game-using-python',
  },
]

export const FUNDED_PROJECT = {
  title: 'IoT Based Warehouse Security System',
  fundedBy: 'MSME 4.0',
  amountLakhs: 12.5,
}

export const CERTIFICATIONS = [
  'NPTEL Computer Interface',
  'Coursera Cybersecurity Essentials',
  'Google AI Essentials',
]

export const CONTACT = {
  phone: '+91 9655576962',
  email: 'arulselvanmahalingam@gmail.com',
  linkedin: 'https://www.linkedin.com', // TODO: replace with actual profile
  github: 'https://github.com/ARULSELVANMAHALINGAM',
}

export const GITHUB_USERNAME = 'ARULSELVANMAHALINGAM'

// Simple static knowledge base for portfolio chatbot
export const CHAT_KNOWLEDGE = {
  summary:
    'Arul Selvan K M is a Computer Science Engineering student, full stack developer, and AI enthusiast with CGPA 8.0.',
  skills: SKILL_CATEGORIES,
  experience: EXPERIENCE,
  projects: PROJECTS,
  fundedProject: FUNDED_PROJECT,
  contact: CONTACT,
}

export type ResolvedGitHubRepo = Pick<
  GitHubRepo,
  'name' | 'description' | 'stargazers_count' | 'html_url'
>


