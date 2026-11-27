export const profile = {
  name: "Tesfaye Adugna",
  shortName: "TA",
  role: "Software Engineer",
  company: "Google",
  location: "Warsaw, Poland",
  email: "adugnatesfaye888@gmail.com",
  headline:
    "Building resilient distributed infrastructure, secure workload isolation, and applied AI systems.",
  bio: "I'm a Software Engineer at Google in Warsaw, Poland, focused on infrastructure abstraction, resource management, overload protection, and safe execution of untrusted workloads. Previously, I served as Head of Education at Africa to Silicon Valley (A2SV), improved OpenAI's GPT-4 mathematical and programming capabilities through Turing, and researched processor formal verification at the University of Michigan.",
  resumeUrl: "/resume.pdf",
  resumeFilename: "Tesfaye_Adugna_Resume.pdf",
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "github.com/TesfayeAdugna",
      href: "https://github.com/TesfayeAdugna",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "linkedin.com/in/tesfaye-adugna",
      href: "https://www.linkedin.com/in/tesfaye-adugna/",
    },
    {
      id: "x",
      label: "X (Twitter)",
      handle: "@TesfishAdugna",
      href: "https://x.com/TesfishAdugna",
    },
  ],
};

export const navLinks = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "impact", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const heroHighlights = [
  {
    value: "Google",
    label: "Software Engineer",
    detail: "Infrastructure & Security · Warsaw",
  },
  {
    value: "500+",
    label: "Model Flaws Rectified",
    detail: "GPT-4 math & code · Turing / OpenAI",
  },
  {
    value: "2+ Yrs",
    label: "Head of Education",
    detail: "Africa to Silicon Valley (A2SV)",
  },
  {
    value: "U-M AURA",
    label: "Formal Verification",
    detail: "Processor SDC reliability research",
  },
];

export const profileSpec = [
  { key: "current_role", value: "Software Engineer @ Google" },
  { key: "location", value: "Warsaw, Poland" },
  { key: "focus", value: "Infrastructure · Reliability · Isolation" },
  { key: "leadership", value: "Former Head of Education · A2SV" },
  { key: "research", value: "Formal Verification · Univ. of Michigan" },
  { key: "education", value: "B.Sc. Software Engineering · AAU" },
];

export const coreStackBadges = [
  "C++",
  "Python",
  "Java",
  "Protocol Buffers",
  "Flutter",
  "Distributed Systems",
];

export const experiences = [
  {
    id: "google",
    company: "Google",
    role: "Software Engineer",
    period: "Apr 2025 — Present",
    location: "Warsaw, Poland",
    current: true,
    bullets: [
      "Improved resource management by developing solutions that abstract multiple physical infrastructure components into a unified interface, streamlining user interactions.",
      "Contributed to system stability and performance by designing mechanisms that prevent overloads and optimize resource allocation.",
      "Enhanced production security by introducing methods to safely run untrusted workloads in isolated environments.",
    ],
    stack: [
      "C++",
      "Java",
      "SQL",
      "Protocol Buffers",
      "Shell Script",
      "Distributed Systems",
    ],
  },
  {
    id: "a2sv",
    company: "Africa to Silicon Valley (A2SV)",
    role: "Head of Education",
    period: "Nov 2022 — Dec 2024",
    location: "Palo Alto, California",
    current: false,
    bullets: [
      "Led educational planning, encompassing strategic development and program scheduling for technical lectures, algorithmic problem-solving sessions, and contests.",
      "Managed teaching processes across cohorts, ensuring adherence to academic policies and sustaining high instructional quality.",
      "Conducted regular one-on-one mentoring sessions with students, delivering actionable technical feedback and support for academic and career progress.",
    ],
    stack: [
      "Technical Leadership",
      "Algorithms & Data Structures",
      "Curriculum Strategy",
      "Mentorship",
    ],
  },
  {
    id: "turing",
    company: "Turing Enterprises Inc.",
    role: "Python Developer · OpenAI Engagement",
    period: "Jan 2023 — Oct 2023",
    location: "Palo Alto, California",
    current: false,
    bullets: [
      "Engaged as a Python Developer collaborating with OpenAI to strengthen GPT model performance on mathematical reasoning and programming tasks.",
      "Identified and corrected over 500 model flaws, improving trajectory accuracy and overall system reliability.",
      "Applied machine learning techniques and Python engineering to contribute to production AI improvements and GPT-4 plugin workflows.",
    ],
    stack: [
      "Python",
      "Machine Learning",
      "GPT-4",
      "NumPy",
      "SciPy",
      "TensorFlow",
    ],
  },
  {
    id: "umich",
    company: "University of Michigan",
    role: "Research Assistant Intern (AURA Program)",
    period: "May 2023 — Aug 2023",
    location: "Ann Arbor, Michigan",
    current: false,
    bullets: [
      "Specialized in formal verification techniques for ensuring processor robustness against silent data corruptions (SDCs).",
      "Collaborated closely with Prof. Yatin Manerkar as mentor and advisor, contributing to research advancing processor reliability and hardware security.",
    ],
    stack: [
      "Formal Verification",
      "Processor Security",
      "Verilog",
      "Computer Architecture",
    ],
  },
];

export const projectCategories = ["All", "Systems & AI", "Mobile", "Full-Stack"];

export const projects = [
  {
    id: "virtual-cells",
    title: "Virtual Cells",
    category: "Systems & AI",
    period: "Apr 2025 — Present",
    featured: true,
    visibility: "Production · Google",
    summary:
      "Virtualized infrastructure abstraction unifying multiple physical infrastructure units into a single streamlined management interface.",
    highlights: [
      "Reduced operational complexity across physical resource layers through unified abstraction.",
      "Designed safeguards preventing system overloads and protecting critical infrastructure stability.",
      "Built isolation mechanisms to securely execute untrusted workloads in production environments.",
    ],
    stack: ["C++", "Java", "SQL", "Protocol Buffers", "Shell Script"],
  },
  {
    id: "programming-assistant",
    title: "Programming Assistant (GPT-4)",
    category: "Systems & AI",
    period: "Jan 2023 — Oct 2023",
    featured: true,
    visibility: "Turing · OpenAI Engagement",
    summary:
      "Python optimization and plugin engineering for GPT mathematical calculations, reasoning accuracy, and software development workflows.",
    highlights: [
      "Contributed to plugins integrated into GPT-4 during its transition from GPT-3.5.",
      "Identified and rectified over 500 model flaws, raising precision and trajectory reliability.",
    ],
    stack: [
      "Python",
      "NumPy",
      "SciPy",
      "Pandas",
      "SymPy",
      "TensorFlow",
      "scikit-learn",
      "Matplotlib",
    ],
  },
  {
    id: "rateeat",
    title: "RateEat",
    category: "Mobile",
    period: "Jul 2022 — Sep 2022",
    featured: false,
    liveUrl: "https://rateeat.app/",
    liveLabel: "Visit RateEat",
    summary:
      "Item-specific dining review and discovery platform surfacing granular food ratings and actionable growth insights for businesses.",
    highlights: [
      "Implemented 70% of mobile UI screens faithfully from Figma designs.",
      "Architected features with BLoC state management and Clean Architecture for scalability.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "API Integration",
      "BLoC",
      "Clean Architecture",
      "Google Maps API",
      "Firebase",
      "Figma",
    ],
  },
  {
    id: "erdata",
    title: "Erdata",
    category: "Full-Stack",
    period: "Oct 2021 — Jul 2022",
    featured: false,
    repoUrl: "https://github.com/TesfayeAdugna/Erdata-App",
    repoLabel: "Mobile Repo",
    secondaryUrl: "https://github.com/TesfayeAdugna/Erdata",
    secondaryLabel: "Web Repo",
    summary:
      "Full-stack humanitarian web and mobile platform innovating tech-supported aid for street children in Addis Ababa, Ethiopia.",
    highlights: [
      "Led project development end-to-end across Flutter mobile client, web portal, and Spring Boot APIs.",
      "Expanded visibility for international supporters and simplified direct humanitarian assistance.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Spring Boot",
      "RESTful APIs",
      "MySQL",
      "JavaScript",
      "HTML/CSS",
      "Bootstrap",
    ],
  },
  {
    id: "agenagn",
    title: "Agenagn",
    category: "Full-Stack",
    period: "Oct 2021 — Jan 2022",
    featured: false,
    repoUrl: "https://github.com/TesfayeAdugna/Agenagn",
    repoLabel: "View on GitHub",
    summary:
      "Peer-to-peer e-commerce web platform enabling users to list, browse, search, and trade secondhand items.",
    highlights: [
      "Collaborated in a 5-developer team implementing user profiles, category search, and listings.",
      "Built full-stack web flows powered by Java Spring Boot and responsive frontend views.",
    ],
    stack: ["Spring Boot", "Java", "HTML/CSS", "Bootstrap"],
  },
  {
    id: "disease-prediction",
    title: "Disease Prediction System",
    category: "Systems & AI",
    period: "Open Source · 2023",
    featured: false,
    repoUrl: "https://github.com/TesfayeAdugna/disease-prediction-system",
    repoLabel: "View on GitHub",
    summary:
      "Machine learning web application that evaluates patient-reported symptoms and outputs probabilistic disease forecasts.",
    highlights: [
      "Integrated trained scikit-learn classification pipelines with a Django web application.",
      "Structured symptom preprocessing and probability scoring for responsive predictions.",
    ],
    stack: ["Python", "Django", "scikit-learn", "Pandas", "NumPy"],
  },
];

export const impactSpotlights = [
  {
    id: "research",
    eyebrow: "Formal Verification · Hardware Security",
    accent: "teal",
    organization: "University of Michigan · AURA Program",
    period: "May 2023 — Aug 2023",
    title: "Processor Robustness Against Silent Data Corruptions",
    description:
      "Researched formal verification methodologies to detect and mitigate silent data corruptions (SDCs) in modern processors, working directly under Prof. Yatin Manerkar to advance hardware reliability and security.",
    tags: ["Formal Verification", "Silent Data Corruptions", "Verilog", "Hardware Reliability"],
  },
  {
    id: "leadership",
    eyebrow: "Leadership · Engineering Mentorship",
    accent: "warm",
    organization: "Africa to Silicon Valley (A2SV)",
    period: "Nov 2022 — Dec 2024",
    title: "Scaling Software Engineering Education Across Africa",
    description:
      "As Head of Education for over two years, directed strategic curriculum planning, algorithmic lectures, competitive programming contests, instructional quality governance, and regular 1:1 technical mentorship.",
    tags: ["Head of Education", "Curriculum Strategy", "Competitive Programming", "1:1 Mentorship"],
  },
];

export const skillGroups = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Systems, application, and hardware description",
    items: [
      "C++",
      "Python",
      "Java",
      "TypeScript",
      "JavaScript",
      "Dart",
      "C",
      "SQL",
      "Shell Script",
      "Verilog",
      "HTML/CSS",
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Platforms",
    subtitle: "Cross-platform mobile, frontend, and backend services",
    items: [
      "Flutter",
      "FlutterFlow",
      "React.js",
      "Next.js",
      "Angular",
      "Vue.js",
      "Spring Boot",
      "Django",
      "Flask",
      "Node.js",
      "Android SDK",
      "iOS SDK",
      "Bootstrap",
    ],
  },
  {
    id: "ai-data",
    title: "AI, ML & Data Systems",
    subtitle: "Modeling, scientific computing, and serialization",
    items: [
      "TensorFlow",
      "PyTorch",
      "scikit-learn",
      "NumPy",
      "SciPy",
      "Pandas",
      "SymPy",
      "Matplotlib",
      "Seaborn",
      "Protocol Buffers",
      "MySQL",
      "Firebase",
    ],
  },
  {
    id: "concepts",
    title: "Systems & CS Foundations",
    subtitle: "Core computer science and architecture domains",
    items: [
      "Distributed Systems",
      "Cloud Computing",
      "Operating Systems",
      "Formal Verification",
      "Artificial Intelligence",
      "Machine Learning",
      "Neural Networks",
      "Compilers",
      "Virtual & Cache Memory",
      "Encryption & Decryption",
      "APIs",
      "Database Normalization",
      "Agile Methodology",
    ],
  },
];

export const education = {
  institution: "Addis Ababa University",
  degree: "Bachelor of Science in Software Engineering",
  graduation: "Graduated July 2024",
  location: "Addis Ababa, Ethiopia",
  coursework: [
    "Data Structures & Algorithms (Python)",
    "Computer Programming (C++)",
    "Object-Oriented Programming (Java)",
    "Web Design & Programming (HTML, CSS, JavaScript, Bootstrap, Java, Spring Boot)",
    "Mobile Application Programming (Dart, Flutter)",
  ],
};
