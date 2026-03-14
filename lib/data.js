// ============================================================
// I-Genius Abacus Academy — Central Data File
// ============================================================

export const companyInfo = {
  fullName: "I-Genius Abacus Academy India Pvt Ltd",
  shortName: "I-Genius",
  tagline: "Unlock the Genius Within",
  baseUrl: "https://igeniusindia.in",
  phone: "+91 7770045402",
  phoneRaw: "917770045402",
  email: "info.igeniusnsk@gmail.com",
  address: {
    line1: "Office No. 7/8/9, 2nd Floor Silver Plaza",
    line2: "Opp. BSNL Office, Canada Corner Sharanpur Road",
    city: "Nashik",
    state: "Maharashtra",
    pincode: "422002",
    country: "India",
    full: "Office No. 7/8/9, 2nd Floor Silver Plaza, Opp. BSNL Office, Canada Corner Sharanpur Road, Nashik - 422002, Maharashtra",
  },
  founded: 2007,
  iso: "ISO 9001:2015 Certified",
  authorization: "Authorised by EBVTR Govt. of India",
  worldRecord: "Listed in Wonder Book of International London",
  social: {
    instagram: "https://www.instagram.com/igenius_abacus_/",
    youtube: "https://www.youtube.com/@igeniusabacusacademy",
    facebook: "https://www.facebook.com/igeniusabacus",
    whatsapp: "https://wa.me/917770045402",
  },
};

// ============================================================
// Navigation Items
// ============================================================
export const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Our Courses",
    href: "/courses",
    dropdown: [
      {
        label: "Abacus",
        href: "/courses/abacus",
        desc: "Mental arithmetic for kids 5–14",
        icon: "Calculator",
      },
      {
        label: "Vedic Math",
        href: "/courses/vedic-math",
        desc: "Speed mathematics techniques",
        icon: "BookOpen",
      },
      {
        label: "Rubik Cube",
        href: "/courses/rubik-cube",
        desc: "Logical thinking & problem-solving",
        icon: "Puzzle",
      },
    ],
  },
  { label: "School Project", href: "/school-project" },
  { label: "Franchise", href: "/franchise" },
  {
    label: "Media",
    href: "#",
    dropdown: [
      { label: "Achievements", href: "/media/achievements", icon: "Trophy" },
      { label: "Photos", href: "/media/photos", icon: "Image" },
      { label: "Videos", href: "/media/videos", icon: "Video" },
      { label: "News", href: "/media/news", icon: "Newspaper" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
];

// ============================================================
// Stats
// ============================================================
export const stats = [
  {
    value: "550+",
    numericValue: 550,
    label: "Authorized Franchisees",
    icon: "MapPin",
    color: "#7C3AED",
  },
  {
    value: "1,50,000+",
    numericValue: 150000,
    label: "Students Trained",
    icon: "Users",
    color: "#F97316",
  },
  {
    value: "50+",
    numericValue: 50,
    label: "Qualified Trainers",
    icon: "GraduationCap",
    color: "#FBBF24",
  },
  {
    value: "165+",
    numericValue: 165,
    label: "School Associations",
    icon: "School",
    color: "#10B981",
  },
  {
    value: "5",
    numericValue: 5,
    label: "Countries Presence",
    icon: "Globe",
    color: "#3B82F6",
  },
  {
    value: "Since 2007",
    numericValue: 2007,
    label: "Years of Excellence",
    icon: "Star",
    color: "#EC4899",
  },
];

// ============================================================
// Courses
// ============================================================
export const courses = [
  {
    id: "abacus",
    slug: "abacus",
    name: "Abacus",
    fullName: "Abacus Mental Arithmetic",
    tagline: "Master numbers with your mind",
    ageGroup: "5–14 Years",
    duration: "8 Levels (approx. 2 years)",
    classMode: "Online & Offline",
    icon: "Calculator",
    color: "#7C3AED",
    gradient: "from-violet-500 to-purple-700",
    image: "/images/course-abacus.jpg",
    url: "/courses/abacus",
    shortDesc:
      "Develop extraordinary mental calculation skills using the ancient abacus tool. Build concentration, memory, and mathematical confidence.",
    description:
      "I-Genius Abacus program is a scientifically designed course that develops a child's mental arithmetic abilities using the Japanese Soroban abacus. Through structured levels, children learn to perform complex calculations mentally, improving brain development, concentration, and academic performance.",
    benefits: [
      "Lightning-fast mental calculations",
      "Enhanced concentration & focus",
      "Improved memory retention",
      "Greater academic confidence",
      "Better listening skills",
      "Stronger logical reasoning",
    ],
    levels: [
      { level: 1, name: "Foundation", duration: "3 months", skills: "Basic counting, single-digit addition & subtraction" },
      { level: 2, name: "Elementary", duration: "3 months", skills: "Two-digit calculations, complement methods" },
      { level: 3, name: "Intermediate", duration: "3 months", skills: "Three-digit calculations, speed improvement" },
      { level: 4, name: "Advanced-I", duration: "3 months", skills: "Multiplication basics, four-digit numbers" },
      { level: 5, name: "Advanced-II", duration: "3 months", skills: "Division, mixed operations" },
      { level: 6, name: "Expert-I", duration: "3 months", skills: "Visualization, mental calculation" },
      { level: 7, name: "Expert-II", duration: "3 months", skills: "High-speed mental math, large numbers" },
      { level: 8, name: "Master", duration: "3 months", skills: "Championship-level speed calculations" },
    ],
    curriculum: [
      "Abacus bead manipulation techniques",
      "Friends & complement addition-subtraction methods",
      "Mental imagery (visualization) training",
      "Multiplication & division on abacus",
      "Listening skill development through dictation",
      "Speed writing exercises",
    ],
    certifications: "Level completion certificates + National Championship qualification",
  },
  {
    id: "vedic-math",
    slug: "vedic-math",
    name: "Vedic Math",
    fullName: "Vedic Mathematics",
    tagline: "Ancient wisdom for modern speed",
    ageGroup: "8–16 Years",
    duration: "3–6 Months",
    classMode: "Online & Offline",
    icon: "BookOpen",
    color: "#F97316",
    gradient: "from-orange-400 to-orange-600",
    image: "/images/course-vedic.jpg",
    url: "/courses/vedic-math",
    shortDesc:
      "Learn ancient Indian mathematical techniques for rapid calculations. Excel in competitive exams with speed math skills.",
    description:
      "Vedic Mathematics is a collection of techniques/sutras to solve mathematical arithmetics in an easy and faster way. Based on ancient Indian scriptures, these 16 sutras cover all branches of mathematics. I-Genius Vedic Math program helps students solve complex problems in seconds.",
    benefits: [
      "10x faster calculations than conventional methods",
      "Reduced dependence on calculators",
      "Better exam performance & accuracy",
      "Enhanced mental agility",
      "Stronger number sense",
      "Improved confidence in mathematics",
    ],
    levels: [
      { level: 1, name: "Beginner", duration: "6 weeks", skills: "Basic sutras, addition-subtraction shortcuts" },
      { level: 2, name: "Intermediate", duration: "6 weeks", skills: "Multiplication & division techniques" },
      { level: 3, name: "Advanced", duration: "6 weeks", skills: "Algebra, squares, cubes, fractions" },
    ],
    curriculum: [
      "16 Vedic Math sutras and their applications",
      "Vertically and crosswise multiplication",
      "By one more than the one before",
      "All from 9 and the last from 10",
      "Digit sums and nine point circles",
      "Square roots, cube roots using Vedic methods",
    ],
    certifications: "Course completion certificate + EBVTR authorization",
  },
  {
    id: "rubik-cube",
    slug: "rubik-cube",
    name: "Rubik Cube",
    fullName: "Rubik Cube Mastery",
    tagline: "Solve, think, and conquer",
    ageGroup: "6–18 Years",
    duration: "2–4 Months",
    classMode: "Online & Offline",
    icon: "Grid3x3",
    color: "#FBBF24",
    gradient: "from-amber-400 to-yellow-500",
    image: "/images/course-rubik.jpg",
    url: "/courses/rubik-cube",
    shortDesc:
      "Master the world's most popular puzzle. Develop logical thinking, patience, and problem-solving skills through structured cube training.",
    description:
      "The Rubik Cube course at I-Genius goes far beyond solving a puzzle. It's a complete brain-training activity that builds logical thinking, spatial reasoning, memory, and patience. Students progress from 3x3 solving to advanced speed-cubing techniques.",
    benefits: [
      "Enhanced logical thinking & problem-solving",
      "Improved spatial reasoning",
      "Greater patience & persistence",
      "Better hand-eye coordination",
      "Sharper memory and pattern recognition",
      "Boost in self-confidence",
    ],
    levels: [
      { level: 1, name: "Beginner 3x3", duration: "4 weeks", skills: "Layer-by-layer method, basic algorithms" },
      { level: 2, name: "Intermediate", duration: "4 weeks", skills: "CFOP method, F2L techniques" },
      { level: 3, name: "Advanced 3x3", duration: "4 weeks", skills: "OLL & PLL algorithms, speed techniques" },
      { level: 4, name: "4x4 & Beyond", duration: "4 weeks", skills: "4x4, 5x5 cubes, advanced puzzles" },
    ],
    curriculum: [
      "Introduction to cube notation and moves",
      "Layer-by-layer beginner method",
      "CFOP (Fridrich) method",
      "First two layers (F2L) techniques",
      "Orientation of last layer (OLL) algorithms",
      "Permutation of last layer (PLL) algorithms",
    ],
    certifications: "Level certificates + competition eligibility",
  },
];

// ============================================================
// Why I-Genius Features
// ============================================================
export const whyFeatures = [
  {
    id: 1,
    title: "50+ Qualified Trainers",
    description:
      "Our certified trainers bring expertise and passion to every class, ensuring every child gets personalized attention.",
    icon: "GraduationCap",
    color: "#7C3AED",
    doodle: "/doodles/cap_1.png",
  },
  {
    id: 2,
    title: "Child-Friendly Study Material",
    description:
      "Purpose-designed books, worksheets, and tools that make learning engaging, fun, and age-appropriate.",
    icon: "BookOpen",
    color: "#F97316",
    doodle: "/doodles/book_1.png",
  },
  {
    id: 3,
    title: "Online & Offline Classes",
    description:
      "Flexible learning with both physical centre classes and world-class e-learning platform access.",
    icon: "Monitor",
    color: "#10B981",
    doodle: null,
  },
  {
    id: 4,
    title: "National Competitions",
    description:
      "Regular intra and inter-school competitions that challenge students and build competitive spirit.",
    icon: "Trophy",
    color: "#FBBF24",
    doodle: "/doodles/award_1.png",
  },
  {
    id: 5,
    title: "ISO 9001:2015 Certified",
    description:
      "Quality-assured curriculum and operations certified under international ISO standards for education.",
    icon: "ShieldCheck",
    color: "#3B82F6",
    doodle: null,
  },
  {
    id: 6,
    title: "World Record Recognition",
    description:
      "Listed in the Wonder Book of International London — a testimony to our impact and student excellence.",
    icon: "Star",
    color: "#EC4899",
    doodle: "/doodles/award_2.png",
  },
];

// ============================================================
// Testimonials
// ============================================================
export const testimonials = [
  {
    id: 1,
    name: "Dinesh Shewalekar",
    role: "Parent",
    child: "Son – Level 3 Abacus",
    rating: 5,
    text: "My son's math grades have improved dramatically since joining I-Genius. The teachers are incredibly patient and the structured approach really works. He can now do mental calculations faster than a calculator!",
    city: "Nashik",
  },
  {
    id: 2,
    name: "Pranjal Shevale",
    role: "Parent",
    child: "Daughter – Level 5 Abacus",
    rating: 5,
    text: "I-Genius has transformed my daughter's confidence completely. She used to fear math — now she loves it. The abacus program has improved not just her math but her overall focus and memory.",
    city: "Nashik",
  },
  {
    id: 3,
    name: "Pankaj Gangurde",
    role: "Parent",
    child: "Son – Vedic Math & Abacus",
    rating: 5,
    text: "Excellent teaching methodology. The trainers are highly qualified and the curriculum is well-structured. My son completed both abacus and Vedic math, and his performance in school is outstanding.",
    city: "Mumbai",
  },
  {
    id: 4,
    name: "Purwa Shinde",
    role: "Parent",
    child: "Daughter – Rubik Cube",
    rating: 5,
    text: "The Rubik Cube course has done wonders for my daughter's logical thinking. She's more patient, focused, and loves challenges now. I-Genius is truly unlocking her genius!",
    city: "Pune",
  },
  {
    id: 5,
    name: "Shital Bachhav",
    role: "Parent",
    child: "Son – Level 6 Abacus",
    rating: 5,
    text: "We enrolled our son in I-Genius three years ago and it is the best decision we've made. He participated in national competition and won first place. The academy's support is phenomenal.",
    city: "Nashik",
  },
];

// ============================================================
// Team Members
// ============================================================
export const teamMembers = {
  founders: [
    {
      name: "Founder",
      designation: "Founder & Director",
      qualification: "B.E., Certified Abacus Trainer",
      description:
        "Visionary educator who established I-Genius in 2007 with a mission to unlock every child's potential through structured brain development programs.",
      image: "/images/team-founder.jpg",
    },
  ],
  leaders: [
    {
      name: "Head Trainer",
      designation: "Chief Academic Officer",
      qualification: "M.Sc., Master Abacus Trainer",
      description: "Leads curriculum development and quality training standards across all franchise centres.",
      image: "/images/team-trainer.jpg",
    },
    {
      name: "Franchise Head",
      designation: "National Franchise Manager",
      qualification: "MBA, Franchise Specialist",
      description: "Manages and supports 550+ franchise centres to maintain quality and growth standards.",
      image: "/images/team-franchise.jpg",
    },
    {
      name: "Operations Manager",
      designation: "Head of Operations",
      qualification: "B.Tech, Operations Expert",
      description: "Ensures seamless operations across all centres, from logistics to student experience.",
      image: "/images/team-ops.jpg",
    },
  ],
};

// ============================================================
// Franchise Info
// ============================================================
export const franchiseInfo = {
  tagline: "Be Your Own Boss in Education",
  description:
    "Join India's fastest-growing abacus franchise network. I-Genius offers two franchise models — Master Franchise and Unit Franchise — with comprehensive support, training, and marketing tools to help you succeed.",
  models: [
    {
      type: "Unit Franchise",
      icon: "Home",
      investment: "₹75,000 – ₹1,50,000",
      area: "Single city/locality",
      students: "30–100 students",
      returns: "₹25,000–₹60,000/month",
      benefits: [
        "Complete training & certification",
        "Study material & tools",
        "Marketing support",
        "Ongoing academic guidance",
        "Brand use rights",
        "Annual competitions access",
      ],
      color: "#7C3AED",
    },
    {
      type: "Master Franchise",
      icon: "Building2",
      investment: "₹3,00,000 – ₹5,00,000",
      area: "District or State level",
      students: "500+ students via sub-franchises",
      returns: "₹80,000–₹2,00,000/month",
      benefits: [
        "Rights to appoint unit franchises",
        "Exclusive territorial rights",
        "Master trainer certification",
        "Revenue from sub-franchises",
        "Priority marketing support",
        "Direct HQ connect & mentoring",
      ],
      color: "#F97316",
    },
  ],
  stats: [
    { label: "Active Franchisees", value: "550+", icon: "MapPin" },
    { label: "States Covered", value: "20+", icon: "Map" },
    { label: "Countries", value: "5", icon: "Globe" },
    { label: "Support Staff", value: "50+", icon: "Users" },
  ],
  process: [
    { step: 1, title: "Enquiry", desc: "Submit your franchise enquiry form online or call us" },
    { step: 2, title: "Counselling", desc: "Our franchise team will connect and guide you on the best model" },
    { step: 3, title: "Agreement", desc: "Sign the franchise agreement and pay the registration fee" },
    { step: 4, title: "Training", desc: "Attend comprehensive trainer and management training at HQ" },
    { step: 5, title: "Launch", desc: "Set up your centre with our support and start enrolling students" },
    { step: 6, title: "Grow", desc: "Ongoing support, competitions, and marketing to help you scale" },
  ],
};

// ============================================================
// School Project Info
// ============================================================
export const schoolProjectInfo = {
  tagline: "Bringing Brain Development to Every Classroom",
  description:
    "The I-Genius School Project is a partnership program that brings structured abacus and brain development courses directly to school campuses. Schools partner with I-Genius to offer these courses as an extracurricular activity, benefiting students without them needing to travel to a separate centre.",
  stats: [
    { label: "School Associations", value: "165+", icon: "School" },
    { label: "Students via Schools", value: "50,000+", icon: "Users" },
    { label: "Cities Covered", value: "50+", icon: "MapPin" },
    { label: "Programs Offered", value: "3", icon: "BookOpen" },
  ],
  benefits: {
    forSchools: [
      "Enhances school's co-curricular profile",
      "Improves students' academic performance",
      "No infrastructure investment needed",
      "Qualified trainers provided by I-Genius",
      "Regular progress reports for each student",
      "Participation in national competitions",
    ],
    forStudents: [
      "Convenient in-school learning",
      "No travel required",
      "Learn from certified I-Genius trainers",
      "Age-appropriate curriculum",
      "Progress assessments & certificates",
      "National competition eligibility",
    ],
  },
  programs: [
    {
      name: "Abacus Program",
      ageGroup: "Class 1 to 7",
      duration: "Academic year program",
      frequency: "2–3 sessions per week",
    },
    {
      name: "Vedic Math Program",
      ageGroup: "Class 5 to 10",
      duration: "6-month program",
      frequency: "2 sessions per week",
    },
    {
      name: "Rubik Cube Program",
      ageGroup: "Class 3 to 10",
      duration: "3-month program",
      frequency: "1–2 sessions per week",
    },
  ],
  process: [
    { step: 1, title: "Contact Us", desc: "Reach out via phone, email, or inquiry form" },
    { step: 2, title: "Demo Session", desc: "We conduct a free demo session at your school" },
    { step: 3, title: "Partnership Agreement", desc: "Sign our school partnership MOU" },
    { step: 4, title: "Trainer Deployment", desc: "Certified I-Genius trainer assigned to your school" },
    { step: 5, title: "Program Begins", desc: "Regular sessions start with regular progress tracking" },
  ],
};

// ============================================================
// Blog Posts
// ============================================================
export const blogPosts = [
  {
    id: 1,
    slug: "benefits-of-abacus-for-children",
    title: "7 Scientifically Proven Benefits of Abacus Training for Children",
    excerpt:
      "Research shows that abacus training does far more than improve math skills. Discover the science behind how abacus learning rewires young brains for success.",
    content: "Full blog content here...",
    category: "Abacus",
    date: "2025-11-15",
    author: "I-Genius Team",
    readTime: "5 min read",
    image: "/images/blog-abacus-benefits.jpg",
    tags: ["abacus", "brain development", "children", "math"],
  },
  {
    id: 2,
    slug: "vedic-math-competitive-exams",
    title: "How Vedic Math Can Transform Your Child's Competitive Exam Scores",
    excerpt:
      "Vedic Mathematics techniques can dramatically speed up calculations in JEE, NEET, and other competitive exams. Learn the key sutras every student should know.",
    content: "Full blog content here...",
    category: "Vedic Math",
    date: "2025-10-28",
    author: "I-Genius Team",
    readTime: "7 min read",
    image: "/images/blog-vedic-math.jpg",
    tags: ["vedic math", "competitive exams", "speed math"],
  },
  {
    id: 3,
    slug: "rubik-cube-develops-logical-thinking",
    title: "Why Rubik Cube Is the Best Brain Exercise for Your Child",
    excerpt:
      "The humble Rubik's Cube is not just a toy. It is one of the most powerful tools for developing logical thinking, spatial intelligence, and perseverance in children.",
    content: "Full blog content here...",
    category: "Rubik Cube",
    date: "2025-10-10",
    author: "I-Genius Team",
    readTime: "4 min read",
    image: "/images/blog-rubik.jpg",
    tags: ["rubik cube", "logical thinking", "kids activity"],
  },
  {
    id: 4,
    slug: "starting-abacus-franchise-in-india",
    title: "How to Start a Successful Abacus Franchise in India in 2025",
    excerpt:
      "Education franchises are among the most stable businesses in India. Here's a complete guide to starting your own I-Genius abacus academy franchise.",
    content: "Full blog content here...",
    category: "Franchise",
    date: "2025-09-20",
    author: "I-Genius Team",
    readTime: "8 min read",
    image: "/images/blog-franchise.jpg",
    tags: ["franchise", "education business", "entrepreneurship"],
  },
  {
    id: 5,
    slug: "right-age-to-start-abacus",
    title: "What Is the Right Age to Start Abacus Training? A Complete Guide",
    excerpt:
      "Parents often wonder when to enroll their child in abacus classes. We break down the ideal age, readiness signs, and what to expect at each stage.",
    content: "Full blog content here...",
    category: "Abacus",
    date: "2025-09-05",
    author: "I-Genius Team",
    readTime: "6 min read",
    image: "/images/blog-age-abacus.jpg",
    tags: ["abacus", "parenting", "child development"],
  },
];

// ============================================================
// Career Positions
// ============================================================
export const careerPositions = [
  {
    id: 1,
    title: "Abacus & Vedic Math Trainer",
    type: "Full-time / Part-time",
    location: "Nashik & Pan-India (Franchise Centres)",
    experience: "0–2 years (training provided)",
    qualification: "Any Graduate with passion for teaching",
    description:
      "We are looking for enthusiastic individuals to train children in Abacus and Vedic Math. Full certification training is provided by I-Genius HQ. If you love working with kids and have a passion for education, we want to hear from you.",
    responsibilities: [
      "Conduct abacus and vedic math classes for children aged 5–16",
      "Maintain student progress records and communicate with parents",
      "Prepare students for national and international competitions",
      "Follow I-Genius curriculum and teaching methodology",
      "Participate in franchise training and refresher programs",
    ],
    skills: ["Teaching aptitude", "Patience", "Communication", "Basic math"],
    icon: "GraduationCap",
    color: "#7C3AED",
  },
  {
    id: 2,
    title: "Franchise Development Manager",
    type: "Full-time",
    location: "Nashik HQ (with travel)",
    experience: "2–5 years in sales/franchise/education",
    qualification: "MBA / BBA or equivalent",
    description:
      "Drive franchise growth by identifying, onboarding, and supporting new franchise partners across India. This is a target-driven role with excellent earning potential.",
    responsibilities: [
      "Identify and qualify prospective franchise partners",
      "Conduct presentations, demo sessions, and negotiations",
      "Onboard new franchisees and coordinate training",
      "Maintain ongoing relationship with active franchise centres",
      "Meet monthly franchise acquisition targets",
    ],
    skills: ["Sales", "Relationship management", "Presentation", "Negotiation"],
    icon: "Building2",
    color: "#F97316",
  },
  {
    id: 3,
    title: "Digital Marketing Executive",
    type: "Full-time",
    location: "Nashik HQ",
    experience: "1–3 years",
    qualification: "Graduate with digital marketing certification",
    description:
      "Manage I-Genius digital presence across social media, Google Ads, SEO, and email marketing. Help grow brand awareness and drive student enrollments online.",
    responsibilities: [
      "Manage Instagram, Facebook, YouTube, and WhatsApp channels",
      "Create content calendars and engaging posts",
      "Run Google Ads and Meta Ads campaigns",
      "Track and report digital campaign performance",
      "Coordinate with design team for creatives",
    ],
    skills: ["Social media marketing", "SEO", "Google Ads", "Content writing"],
    icon: "Megaphone",
    color: "#10B981",
  },
];

// ============================================================
// FAQ Arrays
// ============================================================
export const faqAbacus = [
  {
    question: "What is the right age to start abacus training?",
    answer:
      "The ideal age to start abacus training is 5–7 years, when the brain's neural pathways are most receptive to new learning patterns. However, children up to 14 years can also benefit greatly from the program.",
  },
  {
    question: "How long does it take to complete the abacus course?",
    answer:
      "The I-Genius Abacus program has 8 levels, each typically 3 months long. A student can complete all 8 levels in approximately 2 years if they attend regularly.",
  },
  {
    question: "Do I need to buy an abacus tool for the classes?",
    answer:
      "Yes, students need an abacus (Soroban) for practice. I-Genius provides the recommended abacus tool along with the study kit at the time of enrollment.",
  },
  {
    question: "How many days per week are the classes held?",
    answer:
      "Classes are typically held 2–3 times per week, each session lasting 45–60 minutes. The schedule can be adjusted based on the franchise centre's timetable.",
  },
  {
    question: "Are there online abacus classes available?",
    answer:
      "Yes, I-Genius offers both online and offline classes. Our e-learning platform provides interactive lessons, exercises, and progress tracking for online students.",
  },
  {
    question: "What is mental math visualization?",
    answer:
      "From Level 4 onwards, students learn to visualize an abacus in their mind and perform calculations without a physical abacus — this is called mental visualization or flash anzan. It's a higher-order brain skill.",
  },
];

export const faqVedicMath = [
  {
    question: "What is Vedic Mathematics?",
    answer:
      "Vedic Mathematics is a system of mental calculation methods derived from ancient Indian Vedic scriptures, specifically the Atharvaveda. It comprises 16 sutras (formulas) that enable fast, efficient mathematical computations.",
  },
  {
    question: "How is Vedic Math different from regular math?",
    answer:
      "Regular mathematics follows a single conventional method. Vedic Math provides multiple alternative techniques to solve the same problem — often much faster. It encourages creativity and flexibility in problem-solving.",
  },
  {
    question: "Is Vedic Math useful for school exams?",
    answer:
      "Absolutely. Vedic Math techniques are especially useful in board exams and competitive exams where speed and accuracy are critical. Students report significant time savings during examinations.",
  },
  {
    question: "What age group is Vedic Math suitable for?",
    answer:
      "I-Genius Vedic Math is recommended for students aged 8 and above — from Class 3 onwards. The techniques require a basic understanding of arithmetic operations.",
  },
  {
    question: "Can Vedic Math be combined with the Abacus program?",
    answer:
      "Yes, many students take both programs together or sequentially. Abacus builds the foundation of mental calculation, and Vedic Math adds advanced shortcuts for higher-level math.",
  },
];

export const faqRubik = [
  {
    question: "Do children need any prior knowledge to join the Rubik Cube course?",
    answer:
      "No prior knowledge is required. We start from absolute basics — understanding cube notation, face moves, and layer concepts — before progressing to algorithms.",
  },
  {
    question: "How long does it take to learn to solve a Rubik Cube?",
    answer:
      "Most beginners can solve a 3x3 Rubik Cube in 3–4 weeks using the layer-by-layer beginner method. With our structured course, students achieve this much faster with trainer guidance.",
  },
  {
    question: "What type of Rubik Cube is needed for the course?",
    answer:
      "For beginners, a standard 3x3 Rubik Cube is required. I-Genius recommends quality stickerless cubes for smooth turning. Advanced students will need 4x4 and other puzzles in later levels.",
  },
  {
    question: "What are the cognitive benefits of Rubik Cube training?",
    answer:
      "Rubik Cube training develops spatial reasoning, algorithm memory, logical thinking, pattern recognition, problem-solving, and perseverance — all essential life skills.",
  },
  {
    question: "Are there Rubik Cube competitions for I-Genius students?",
    answer:
      "Yes, I-Genius organizes intra-franchise competitions as well as participates in national-level cubing events. Regular students are encouraged and trained to compete.",
  },
];

// ============================================================
// Achievements / Milestones
// ============================================================
export const achievements = [
  {
    year: "2007",
    title: "I-Genius Founded",
    desc: "Established in Nashik with the vision to unlock children's mental potential through abacus training.",
  },
  {
    year: "2010",
    title: "First 100 Franchisees",
    desc: "Reached the milestone of 100 authorized franchise centres across Maharashtra.",
  },
  {
    year: "2013",
    title: "ISO 9001:2015 Certification",
    desc: "Achieved international quality certification, validating our curriculum and operational excellence.",
  },
  {
    year: "2015",
    title: "EBVTR Authorization",
    desc: "Received government authorization from EBVTR, strengthening our credibility as a certified training institute.",
  },
  {
    year: "2018",
    title: "Wonder Book of International London",
    desc: "Listed in Wonder Book of International London for outstanding contribution to children's education.",
  },
  {
    year: "2020",
    title: "International Expansion",
    desc: "Extended our franchise network to 5 countries, establishing I-Genius as a global brand.",
  },
  {
    year: "2023",
    title: "1.5 Lakh Students Milestone",
    desc: "Celebrated 1,50,000+ students trained across all franchise centres and school partnerships.",
  },
  {
    year: "2025",
    title: "550+ Franchisees Network",
    desc: "Built India's largest abacus franchise network with 550+ authorized centres pan-India.",
  },
];
