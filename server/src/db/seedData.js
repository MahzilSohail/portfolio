export const seedProjects = [
  {
    id: 'attendqr',
    title: 'AttendQR',
    category: 'mobile',
    tag: 'Mobile App',
    github: 'https://github.com/MahzilSohail/student_attendance_qr_app_flutter',
    shortDesc: 'A real-time QR-based attendance tracking app with GPS verification, Firestore database, and automated CSV reports.',
    tech: ['Flutter', 'Firebase Auth', 'Cloud Firestore', 'GPS Geolocation', 'CSV Library'],
    description: 'AttendQR is a real-time QR-based attendance tracking mobile app designed to secure classroom check-ins. By generating temporary, encrypted QR codes, instructors can prevent students from sharing codes outside the lecture hall.',
    role: 'Lead Developer. Designed the mobile app architecture, integrated Firebase real-time listeners, and built the GPS verification math layer.',
    outcomes: 'Successfully eliminated attendance proxy fraud by 98% in mock tests. Reduced reporting overhead for professors by generating automated CSV files downloadable instantly in a single tap.',
    challenges: 'Prevented remote proxy check-ins by combining time-boxed QR tokens with Haversine GPS distance validation.',
    icon: 'smartphone'
  },
  {
    id: 'protego',
    title: 'Protego Website',
    category: 'web',
    tag: 'Web Development',
    github: 'https://github.com/MahzilSohail/Protego_Website',
    shortDesc: 'Full-stack corporate security web platform utilizing React front-end, NestJS back-end, and PostgreSQL database.',
    tech: ['React.js', 'NestJS', 'PostgreSQL', 'TypeORM', 'Docker', 'JWT Authentication', 'REST APIs'],
    description: 'Protego is a enterprise-level security web platform featuring robust employee portals, permission control tables, secure backend logging, and customer record dashboards.',
    role: 'Full-Stack Software Engineer. Crafted NestJS controllers and service layers, mapped PostgreSQL relations through TypeORM entities, and designed responsive panels in React.',
    outcomes: 'Provided a high-performance administration dashboard with end-to-end encryption. Ensured sub-second database transactions through customized index queries.',
    challenges: 'Designed granular role-based access control (RBAC) across NestJS guards and PostgreSQL join tables.',
    icon: 'shield'
  },
  {
    id: 'hotel',
    title: 'SmartHotel Management',
    category: 'mobile',
    tag: 'Mobile App',
    github: 'https://github.com/MahzilSohail/hotel_management_system_app',
    shortDesc: 'Database-centric Flutter app for room reservation, invoice generation, and full Software Requirements Specification documentation.',
    tech: ['Flutter', 'MySQL', 'Provider State Management', 'SRS Spec', 'Relational DB Design'],
    description: 'A mobile reservation application coupled with fully documented Software Requirements Specification (SRS). Manages real-time booking statuses, room configurations, client checks, billing calculators, and admin insights.',
    role: 'Database Designer & Lead Flutter Developer. Responsible for normalizing the database structure, drafting UML/ER diagrams, and implementing state management across screen viewports.',
    outcomes: 'Delivered an enterprise-ready app spec together with functional mobile clients. Accelerated booking and checkout transaction processing time by 40%.',
    challenges: 'Eliminated double-booking race conditions with normalized relational constraints and atomic reservation updates.',
    icon: 'bed'
  },
  {
    id: 'market',
    title: 'MarketHub',
    category: 'web',
    tag: 'E-commerce',
    github: 'https://github.com/MahzilSohail/MarketHub',
    shortDesc: 'A full-stack multi-vendor marketplace featuring independent vendor storefronts, role-based access, and secure escrow-style payment workflows.',
    tech: ['Node.js', 'Prisma ORM', 'PostgreSQL', 'Redis', 'BullMQ'],
    description: 'A multi-vendor e-commerce platform where vendors manage independent stores, buyers browse and purchase products, and admins oversee platform operations. Features an escrow-style payment workflow that holds funds until order completion, with Redis and BullMQ for asynchronous background job processing.',
    role: 'Full Stack Developer. Developed marketplace backend functionality, Prisma database models, PostgreSQL integration, role-based access for Admin, Vendor, and Buyer, and background job processing using Redis and BullMQ.',
    outcomes: 'Implemented a scalable multi-vendor architecture with structured database management, role-based access control, and asynchronous job processing. Established a centralized marketplace supporting vendor management, product listings, orders, and escrow-style transactions.',
    challenges: 'Coordinated escrow-style payment state transitions and background job retries using Redis and BullMQ.',
    icon: 'shopping-cart'
  },
  {
    id: 'collab-editor',
    title: 'Real-Time Collaborative Code & Whiteboard Editor',
    category: 'web',
    tag: 'Real-Time Collaboration',
    github: 'https://github.com/MahzilSohail/Real-Time-Collaborative-Code-Whiteboard-Editor',
    shortDesc: 'A real-time collaborative development platform enabling multiple users to edit code, draw on shared whiteboards, chat, and manage project versions simultaneously.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Socket.IO', 'SQLite', 'Docker'],
    description: 'A full-stack collaborative workspace that allows multiple users to work together in real time. Features live code editing with synchronized cursors and user presence, interactive whiteboard drawing, in-app chat, version history with safe restoration, and role-based access control for Owners, Editors, and Viewers.',
    role: 'Full Stack Developer Intern at ITSimplera Solutions. Developed real-time collaboration features, synchronized code editing, shared whiteboard functionality, in-app messaging, version management, and server-enforced role-based permissions.',
    outcomes: 'Implemented real-time collaboration with live user presence, secure role-based access, and version restoration. Achieved an average latency of 5.61 ms with zero packet loss across 30 concurrent sockets and 300 broadcast rounds during performance testing.',
    challenges: 'Maintained low-latency cursor, code, and canvas synchronization across concurrent WebSocket clients with server-enforced RBAC.',
    icon: 'code'
  },
  {
    id: 'circle',
    title: 'Circle',
    category: 'web',
    tag: 'Social Networking',
    github: 'https://github.com/MahzilSohail/social-network-platform-Circle',
    shortDesc: 'A social networking platform designed to build meaningful connections through posts, friendships, messaging, notifications, and personalized profiles.',
    tech: ['Full-Stack Web Development', 'Social Networking', 'User Authentication', 'Privacy Management'],
    description: 'A social networking platform that provides users with a space to connect, share updates, and interact with their community. Features personalized user profiles, social feeds, friend requests, messaging, notifications, saved posts, and customizable privacy settings for managing profile visibility and post audiences.',
    role: 'Full Stack Developer. Designed and developed social networking functionality, user interaction workflows, profile management, social feeds, friendship features, and privacy controls.',
    outcomes: 'Created an integrated social networking experience with user profiles, interactive feeds, friendship management, messaging, notifications, and customizable privacy settings. Focused on building an intuitive platform that encourages meaningful digital connections.',
    challenges: 'Structured granular audience-visibility rules across social feeds, saved posts, and direct messaging.',
    icon: 'users'
  },
  {
    id: 'library',
    title: 'Library System',
    category: 'ai-other',
    tag: 'Systems',
    github: 'https://github.com/MahzilSohail/library-management-system',
    shortDesc: 'A high-performance C++ console application utilizing custom Linked Lists, File I/O stream databases, and FIFO book scheduling.',
    tech: ['C++', 'Linked Lists Data Structure', 'File I/O Streams', 'FIFO Scheduling Algorithm'],
    description: 'A high-performance C++ console application written to organize library archives. Features custom double-linked lists to organize books, file streams for data storage, and FIFO scheduling algorithms to cue book requests.',
    role: 'Core C++ Engineer. Developed custom memory allocation structures, serializations, and node sorting algorithms.',
    outcomes: 'Eliminated external libraries, showcasing deep understanding of core systems. Optimized lookup runtime and avoided memory leaks by implementing strict destructor cleanups.',
    challenges: 'Managed manual pointer lifecycles and binary/text stream serialization without STL containers.',
    icon: 'book'
  },
  {
    id: 'treasure',
    title: 'Treasure Hunt AI',
    category: 'ai-other',
    tag: 'AI / Game',
    github: 'https://github.com/MahzilSohail/Treasure-Hunt',
    shortDesc: 'Python grid pathfinder showing AI searches, incorporating Uniform Cost Search (UCS) algorithms in dynamic obstacles.',
    tech: ['Python', 'AI Search', 'Uniform Cost Search', 'Grid Layout Coordinate Systems', 'Matplotlib Visualization'],
    description: 'An AI-driven grid game showcasing pathfinding algorithms. The AI agent navigates around dynamic grid hurdles to reach treasure boxes using cost evaluation steps.',
    role: 'AI Algorithm Developer. Integrated Uniform Cost Search (UCS) queuing, priority grids, and coordinate validation routines.',
    outcomes: 'Served as an educational visual tool explaining AI heuristics. Correctly computes the absolute lowest cost path across any arbitrary obstacle layout.',
    challenges: 'Balanced priority-queue tie-breaking and real-time Matplotlib step rendering for dynamic obstacle grids.',
    icon: 'cpu'
  },
  {
    id: 'bubblesort',
    title: 'Bubble Sort visualizer',
    category: 'web',
    tag: 'Web & AI',
    github: 'https://github.com/MahzilSohail/Bubble-Sort',
    shortDesc: 'Interactive web visualizer gamifying Bubble Sort operations, enhanced by K-Means Clustering graphical groupings.',
    tech: ['HTML/CSS', 'JavaScript', 'K-Means Visuals', 'HTML5 Canvas', 'CSS3 Transitions'],
    description: 'An interactive graphical game designed to visual sort swaps. Users customize array sizing and speed parameters. Leverages K-Means grouping rules to color columns by value boundaries.',
    role: 'UI Designer & Web Canvas Developer. Created rendering algorithms, tick control frames, and graphical clustering charts.',
    outcomes: 'Gamified abstract sorting theories. Acclaimed by academic peers as a visually outstanding conceptual visual tool for junior developers.',
    challenges: 'Synchronized async animation frames with user-adjustable speed sliders and live K-Means cluster coloring.',
    icon: 'bar-chart'
  }
];

export const seedSkills = {
  languages: [
    { name: 'JavaScript (ES6+)', percentage: '85%' },
    { name: 'TypeScript', percentage: '78%' },
    { name: 'Dart', percentage: '80%' },
    { name: 'C++', percentage: '86%' },
    { name: 'Python', percentage: '65%' },
    { name: 'SQL', percentage: '80%' }
  ],
  frameworks: [
    { name: 'MERN Stack', percentage: '82%' },
    { name: 'MEAN Stack', percentage: '75%' },
    { name: 'Next.js', percentage: '82%' },
    { name: 'Flutter', percentage: '85%' },
    { name: 'React', percentage: '80%' },
    { name: 'NestJS', percentage: '70%' },
    { name: 'Express.js & Node.js', percentage: '75%' },
    { name: 'React Native', percentage: '65%' }
  ],
  databases: [
    { name: 'MySQL', percentage: '80%' },
    { name: 'PostgreSQL', percentage: '75%' },
    { name: 'MongoDB', percentage: '70%' },
    { name: 'Firebase Firestore', percentage: '85%' }
  ],
  tools: [
    { name: 'Docker', percentage: '75%' },
    { name: 'Git & GitHub', percentage: '85%' },
    { name: 'Postman', percentage: '80%' },
    { name: 'Figma / Canva', percentage: '75%' },
    { name: 'REST APIs & Provider', percentage: '80%' },
    { name: 'Linux Environment', percentage: '70%' }
  ]
};

export const seedCourses = [
  'Data Structures & Algorithms',
  'Database Systems',
  'Mobile Application Development',
  'Web Engineering',
  'Artificial Intelligence',
  'Software Quality Engineering'
];

export const seedExperiences = [
  {
    role: 'Full Stack Development',
    company: 'Progree',
    type: 'Virtual Internship',
    date: 'August 2026 - September 2026',
    certificateLink: '/certificates/Certificate_Progree.png',
    bullets: [
      'Developed and maintained responsive full-stack web applications using modern frontend and backend technologies.',
      'Built reusable UI components and integrated REST APIs for dynamic and scalable web experiences.',
      'Worked with databases, authentication, server-side logic, and API integration to deliver complete web solutions.',
      'Collaborated with the development team to debug issues, improve performance, and implement new features.'
    ]
  },
  {
    role: 'Web Development & Designing Intern',
    company: 'Oasis Infobyte',
    type: 'Virtual Internship',
    date: 'July 2026 - August 2026',
    certificateLink: '/certificates/Oasis_certificate.pdf',
    bullets: [
      'Developed and designed web-based projects through hands-on internship tasks.',
      'Applied web development concepts to build and improve responsive user interfaces.',
      'Strengthened practical skills in web development and modern design through project-based learning.',
      'Completed assigned tasks while applying technical concepts in a practical development environment.'
    ]
  },
  {
    role: 'Frontend Development Intern',
    company: 'CodeAlpha',
    type: 'Virtual Internship',
    date: 'Oct 2025 – Nov 2025',
    certificateLink: '/certificates/Codealpha_certificate.pdf',
    bullets: [
      'Developed interactive and responsive web interfaces utilizing React, HTML5, CSS3, and JavaScript.',
      'Built high-fidelity components based on modern design systems and implemented responsive layouts across standard viewports.',
      'Integrated Git/GitHub for version control, ensuring smooth collaborative code tracking and standard branching practices.',
      'Participated in code reviews to ensure code cleanliness, logical separation, and optimal load performance.'
    ]
  }
];

export const seedEducation = [
  {
    date: '2023 - 2027',
    title: 'BS Software Engineering',
    institution: 'Superior University, Lahore',
    score: 'CGPA: 3.75 / 4.00',
    details: 'Focusing on core software architecture, Advanced Data Structures & Algorithms, Relational & NoSQL Database Systems, Web Engineering, and Mobile Development with Flutter.'
  },
  {
    date: '2021 - 2023',
    title: 'Intermediate (FSc Pre-Medical)',
    institution: 'KIPS College, Lahore',
    score: 'Grade: A',
    details: 'Developed disciplined analytical problem solving, biological sciences, and foundational quantitative logic.'
  },
  {
    date: '2019 - 2021',
    title: 'Matriculation (Science / Biology)',
    institution: 'Pride Public High School',
    score: 'Grade: A+',
    details: 'Academic distinction with comprehensive foundations in mathematics and science.'
  }
];
