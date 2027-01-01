export const profile = {
  name: 'Amareshwar',
  headline: "Hi, I'm Amareshwar",
  roleLine: 'Java Full Stack Developer | Frontend Developer | Computer Science Graduate',
  intro:
    'Computer Science and Engineering graduate focused on Java Full Stack Development, problem-solving, building practical web applications, and continuous learning.',
  email: 'amareshwarunde@gmail.com',
  phone: '+91-9900684961',
  phoneHref: '+919900684961',
  linkedin: 'https://www.linkedin.com/in/amareshwars007/',
  github: 'https://github.com/amareshwar010',
  location: 'Based in India',
  status: 'Open to Roles',
  resumePath: '/resume.pdf',
  heroTech: ['Core Java', 'OOP', 'Servlets', 'JDBC', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'React.js'],
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'training', label: 'Training' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export const aboutHighlights = [
  { value: '4+', label: 'Featured Projects', accent: 'gradient-icon', icon: 'layers' },
  { value: '7.84', label: 'B.E. CGPA', accent: 'blue-icon', icon: 'award' },
  { value: 'Java FS', label: 'Ongoing Training', accent: 'purple-icon', icon: 'code' },
  { value: 'Entry Level', label: 'Open to Opportunities', accent: 'pink-icon', icon: 'check' },
];

export const orbitSkills = [
  { label: 'Java', className: 's-java' },
  { label: 'OOP', className: 's-oop' },
  { label: 'HTML5', className: 's-html' },
  { label: 'CSS3', className: 's-css' },
  { label: 'JavaScript', className: 's-js' },
  { label: 'SQL', className: 's-sql' },
  { label: 'MySQL', className: 's-mysql' },
  { label: 'Bootstrap', className: 's-bootstrap' },
];

export const skillCategories = [
  {
    index: '01',
    title: 'Programming Languages',
    items: ['Java', 'JavaScript'],
  },
  {
    index: '02',
    title: 'Frontend Technologies',
    items: ['HTML5', 'CSS3', 'Bootstrap 5', 'Responsive Web Design', 'React.js (Learning)'],
  },
  {
    index: '03',
    title: 'Backend Technologies',
    items: ['Core Java', 'OOP', 'Java Servlets', 'JDBC', 'Apache Tomcat 9', 'Java Swing', 'Spring Boot (Learning)'],
  },
  {
    index: '04',
    title: 'Database',
    items: ['MySQL', 'SQL', 'CRUD Operations', 'Relational Database Schema Design'],
  },
  {
    index: '05',
    title: 'CS Fundamentals',
    items: ['Data Structures & Algorithms (DSA)', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
  {
    index: '06',
    title: 'Tools & Version Control',
    items: ['Eclipse IDE', 'Visual Studio Code', 'IntelliJ IDEA', 'MySQL Workbench', 'Git', 'GitHub'],
  },
];

export const projects = [
  {
    id: 'local-service-portal',
    title: 'Local Service Request Portal',
    category: 'fullstack',
    artType: 'portal',
    artTag: 'FULL STACK',
    artIndex: '01 / JAVA + WEB',
    shortLabel: 'JAVA 17 · SERVLETS · JDBC · MYSQL 8',
    bullets: [
      'Developed a full-stack services marketplace with a centralized API Gateway Servlet routing JSON requests to modular Customer, Provider, and Admin controllers.',
      'Integrated user login, registration, profile updates, and CRUD operations using Java Servlets, JDBC, and a 7-table MySQL database.',
      'Built a responsive 15-page frontend with service discovery, bookings, provider approvals, and admin CRUD functionality.',
    ],
    tech: ['Java 17', 'Servlets', 'JDBC', 'MySQL 8', 'Tomcat 9', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
    githubUrl: 'https://github.com/amareshwar010',
    githubLabel: 'GitHub Profile',
    liveUrl: null,
  },
  {
    id: 'drivex-car-rental',
    title: 'DriveX - Car Rental Management System',
    category: 'java',
    artType: 'car',
    artTag: 'DESKTOP APP',
    artIndex: '02 / JAVA + SWING',
    shortLabel: 'JAVA (JSE) · SWING · JDBC · MYSQL',
    bullets: [
      'Developed a desktop application with customer and admin modules, including date-based car availability, booking management, and cancellation using Java Swing, JDBC, and MySQL.',
      'Implemented payment processing, transaction history, receipt generation, profile management, reviews and ratings, and administrative reporting.',
    ],
    tech: ['Java (JSE)', 'Java Swing', 'JDBC', 'MySQL'],
    githubUrl: 'https://github.com/amareshwar010',
    githubLabel: 'GitHub Profile',
    liveUrl: null,
  },
  {
    id: 'stock-market-system',
    title: 'Stock Market Management System',
    category: 'java',
    artType: 'stock',
    artTag: 'JAVA PROJECT',
    artIndex: '03 / JAVA',
    shortLabel: 'CORE JAVA · OOP',
    bullets: [
      'Developed a console-based application featuring user registration, authentication, account operations, fund tracking, stock analysis, and buy/sell transaction workflows.',
      'Applied Encapsulation, Inheritance, Polymorphism, and Abstraction to organize investment-related modules.',
      'Included modules for Mutual Funds, SIPs, ETFs, Bonds, Dividends, and Futures and Options.',
    ],
    tech: ['Core Java', 'OOP', 'Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'],
    githubUrl: 'https://github.com/amareshwar010/Java_Project_1/blob/main/project.java',
    githubLabel: 'View Source',
    liveUrl: null,
  },
  {
    id: 'bus-booking-website',
    title: 'Bus Booking Website',
    category: 'web',
    artType: 'travel',
    artTag: 'WEB DESIGN',
    artIndex: '04 / WEB',
    shortLabel: 'HTML5 · CSS3 · RESPONSIVE',
    bullets: [
      'Created a responsive website featuring Home, About, Destinations, Booking, Login, and Contact sections.',
      'Designed responsive layouts for desktop, tablet, and mobile devices using Flexbox, CSS Grid, and Media Queries.',
      'Implemented animations, transitions, dropdown menus, and a CSS-only hamburger menu.',
    ],
    tech: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid', 'Media Queries', 'Responsive Design'],
    githubUrl: 'https://github.com/amareshwar010/Travel_Booking_Website',
    githubLabel: 'GitHub Repo',
    liveUrl: 'https://amareshwar010.github.io/Travel_Booking_Website',
  },
];

export const trainingData = {
  index: '01',
  period: 'JUNE 2026 — PRESENT',
  program: 'Java Full Stack Development Training',
  organization: 'Innomatics Research Labs',
  points: [
    'Practising Core Java, Object-Oriented Programming, SQL, MySQL, JDBC, and Java Servlets.',
    'Developing responsive frontend applications using HTML5, CSS3, Bootstrap 5, and JavaScript.',
    'Implementing Fetch API integration and CRUD workflows in web applications.',
    'Currently learning React.js and Spring Boot to strengthen full-stack development skills.',
  ],
};

export const experienceData = [
  {
    index: '01',
    period: 'FEBRUARY 2025 — JULY 2025',
    role: 'Trainee Engineer',
    organization: 'Knowx Innovations Pvt. Ltd.',
    points: [
      'Gained practical exposure to Core Java and Object-Oriented Programming concepts, including Encapsulation, Inheritance, Polymorphism, and Abstraction.',
      'Learned how to structure Java code into reusable components and strengthen understanding of application logic, debugging, and code readability.',
    ],
  },
];

export const educationData = [
  {
    degree: 'Bachelor of Engineering',
    field: 'Computer Science and Engineering',
    institution: 'Rajarajeswari College of Engineering, Bengaluru',
    period: '2021 — 2025',
    score: '7.84',
    scoreLabel: 'CGPA',
    primary: true,
    coursework: ['OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'DSA'],
  },
  {
    degree: 'Pre-University Education (PCMB)',
    field: 'Physics, Chemistry, Mathematics & Biology',
    institution: 'Sai Spoorthi PU Science College, Bidar',
    period: '2018 — 2020',
    score: '80.60%',
    scoreLabel: 'PERCENTAGE',
    primary: false,
    coursework: [],
  },
];

export const certificatesData = [
  {
    title: 'Trainee Engineer',
    issuer: 'Knowx Innovations Pvt. Ltd.',
    period: 'February 2025 — July 2025',
  },
];
