import {
  ClassInfo,
  SubjectItem,
  FacultyMember,
  BatchInfo,
  ResultItem,
  TestimonialItem,
  FaqItem
} from '../types';

export const INSTITUTE_INFO = {
  name: 'Apex Academy Kanpur',
  tagline: 'Better Concepts. Better Preparation. Better Results.',
  shortDescription: 'Focused academic coaching for Classes 9–12 with personal guidance, regular tests and structured preparation.',
  phone: '+91 98390 12345',
  rawPhone: '9839012345',
  whatsappNumber: '919839012345',
  email: 'contact@apexacademykanpur.com',
  address: '117/N/88, Main Road Kakadeo, Near Devki Cinema, Kanpur, Uttar Pradesh 208025',
  landmark: 'Near Devki Cinema / Moti Jheel Metro Station, Kakadeo',
  openingHours: 'Mon - Sat: 8:00 AM - 7:30 PM | Sun: 9:00 AM - 1:00 PM',
  googleMapsUrl: 'https://maps.google.com/?q=Kakadeo+Kanpur+Uttar+Pradesh',
  city: 'Kanpur',
  area: 'Kakadeo',
  boardsCovered: ['CBSE', 'ICSE', 'UP Board'],
  highlights: [
    { title: 'Classes 9–12 ONLY', desc: '100% focused strictly on school & board exams', icon: 'GraduationCap' },
    { title: 'Experienced Faculty', desc: 'Subject experts with 10–15+ years board specialization', icon: 'UserCheck' },
    { title: 'Regular Tests', desc: 'Weekly chapter tests & full syllabus board mock series', icon: 'ClipboardList' },
    { title: 'Personal Attention', desc: 'Limited batch size of max 25 students per class', icon: 'HeartHandshake' }
  ]
};

export const CLASSES_DATA: ClassInfo[] = [
  {
    id: 'class-9',
    className: 'Class 9',
    tagline: 'School syllabus + concept building',
    description: 'Lays a rock-solid foundation in core Science & Mathematics required for high school success and board exam readiness.',
    boards: ['CBSE', 'ICSE', 'UP Board'],
    keyFocus: [
      'NCERT & State Board textbook mastery',
      'Fundamental concept clarity in Science & Maths',
      'Regular weekly revision & chapter tests',
      'Answer writing practice for school exams'
    ],
    subjects: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Science']
  },
  {
    id: 'class-10',
    className: 'Class 10',
    tagline: 'Board preparation + revision + tests',
    description: 'Comprehensive board-oriented curriculum designed to maximize 10th Board exam percentages with systematic practice.',
    boards: ['CBSE', 'ICSE', 'UP Board'],
    keyFocus: [
      'Complete Board syllabus coverage by November',
      'Solving last 10 years Board Past Papers (PYQs)',
      'Strict Board-pattern pre-board mock test series',
      'Special sessions for formula memory & diagram practice'
    ],
    subjects: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Science']
  },
  {
    id: 'class-11',
    className: 'Class 11',
    tagline: 'Strong academic foundation',
    description: 'Bridge the gap between 10th and 11th with deep conceptual understanding in Science & Commerce stream subjects.',
    boards: ['CBSE', 'ISC (ICSE)', 'UP Board'],
    keyFocus: [
      'In-depth numerical problem solving in Physics & Chemistry',
      'Strong mathematical derivation & proof techniques',
      'Commerce fundamentals: Accounts, Economics & Business',
      'Regular doubt clearance counters'
    ],
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Accountancy', 'Economics', 'Business Studies']
  },
  {
    id: 'class-12',
    className: 'Class 12',
    tagline: 'Board preparation + revision + mock tests',
    description: 'Rigorous board-focused training ensuring high accuracy, speed, and top scoring performance in 12th Board examinations.',
    boards: ['CBSE', 'ISC (ICSE)', 'UP Board'],
    keyFocus: [
      'Syllabus completion target with 3+ rounds of revision',
      'Targeted sample paper series matching latest board patterns',
      'Personalized test analysis report for every student',
      'Practical exam viva & project guidance'
    ],
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Accountancy', 'Economics', 'Business Studies']
  }
];

export const SUBJECTS_DATA: SubjectItem[] = [
  // Class 9-10 Subjects
  {
    id: 'maths-9-10',
    name: 'Mathematics',
    category: 'Class 9-10',
    description: 'Algebra, Geometry, Trigonometry, Mensuration & Statistics with step-by-step problem solving.',
    iconName: 'Calculator'
  },
  {
    id: 'science-9-10',
    name: 'Science',
    category: 'Class 9-10',
    description: 'Physics, Chemistry & Biology fundamentals explained with visual experiments and diagrams.',
    iconName: 'FlaskConical'
  },
  {
    id: 'english-9-10',
    name: 'English',
    category: 'Class 9-10',
    description: 'Literature comprehension, grammar accuracy, and formal writing skill development.',
    iconName: 'BookOpen'
  },
  {
    id: 'hindi-9-10',
    name: 'Hindi',
    category: 'Class 9-10',
    description: 'Kavya & Gadya prose analysis, vyakaran rules, and essay writing for board scoring.',
    iconName: 'Languages'
  },
  {
    id: 'sst-9-10',
    name: 'Social Science',
    category: 'Class 9-10',
    description: 'History, Geography, Political Science & Economics with timeline memory tricks & map marking.',
    iconName: 'Globe'
  },

  // Class 11-12 Subjects
  {
    id: 'physics-11-12',
    name: 'Physics',
    category: 'Class 11-12',
    stream: 'Science',
    description: 'Mechanics, Electromagnetism, Optics & Modern Physics with derivation mastery.',
    iconName: 'Atom'
  },
  {
    id: 'chemistry-11-12',
    name: 'Chemistry',
    category: 'Class 11-12',
    stream: 'Science',
    description: 'Physical, Organic & Inorganic Chemistry with mechanism pathways & numericals.',
    iconName: 'TestTube'
  },
  {
    id: 'maths-11-12',
    name: 'Mathematics',
    category: 'Class 11-12',
    stream: 'Science',
    description: 'Calculus, Vectors, 3D Geometry, Algebra & Probability with speed techniques.',
    iconName: 'Binary'
  },
  {
    id: 'biology-11-12',
    name: 'Biology',
    category: 'Class 11-12',
    stream: 'Science',
    description: 'Human Physiology, Genetics, Plant Biology & Ecology with labeled diagram drills.',
    iconName: 'Dna'
  },
  {
    id: 'accountancy-11-12',
    name: 'Accountancy',
    category: 'Class 11-12',
    stream: 'Commerce',
    description: 'Partnership, Company Accounts, Financial Statements & Cash Flow fundamentals.',
    iconName: 'ReceiptText'
  },
  {
    id: 'economics-11-12',
    name: 'Economics',
    category: 'Class 11-12',
    stream: 'Commerce',
    description: 'Microeconomics, Macroeconomics & Indian Economic Development with graph practice.',
    iconName: 'TrendingUp'
  },
  {
    id: 'bstudies-11-12',
    name: 'Business Studies',
    category: 'Class 11-12',
    stream: 'Commerce',
    description: 'Principles of Management, Marketing, Finance & Case Study resolution skills.',
    iconName: 'Briefcase'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Experienced Teachers',
    description: 'Subject experts with over 10-15 years of experience in teaching school and board syllabi.',
    icon: 'UserCheck'
  },
  {
    title: 'Personal Attention',
    description: 'Small class batches (max 25 students) so teachers monitor every student’s daily progress.',
    icon: 'HeartHandshake'
  },
  {
    title: 'Regular Tests',
    description: 'Weekly chapter assessments and full-length Board pattern tests conducted regularly.',
    icon: 'ClipboardCheck'
  },
  {
    title: 'Doubt Solving',
    description: 'Dedicated daily 1-on-1 doubt clearing slots after regular classes to resolve every query.',
    icon: 'HelpCircle'
  },
  {
    title: 'Study Material',
    description: 'Structured, printed chapter notes, formula sheets, and compiled last 10-year board PYQs.',
    icon: 'FileText'
  },
  {
    title: 'Performance Tracking',
    description: 'Detailed monthly performance reports and regular parent-teacher meetings in Kanpur.',
    icon: 'BarChart2'
  }
];

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: 'fac-1',
    name: 'Er. Rajesh Sharma',
    subject: 'Physics (Class 11 & 12)',
    qualification: 'M.Tech, IIT Kanpur',
    experience: '14+ Years Teaching Experience',
    specialization: 'Board Physics Derivations & Numerical Problem Specialist',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fac-2',
    name: 'Dr. Shalini Gupta',
    subject: 'Chemistry (Class 11 & 12)',
    qualification: 'Ph.D in Chemistry, CSJM University Kanpur',
    experience: '12+ Years Teaching Experience',
    specialization: 'Organic Reaction Mechanisms & Physical Chemistry',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fac-3',
    name: 'Prof. Vikram Verma',
    subject: 'Mathematics (Class 9 to 12)',
    qualification: 'M.Sc Mathematics (Gold Medalist)',
    experience: '15+ Years Teaching Experience',
    specialization: 'Calculus, Algebra & Board Board Scoring Strategies',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fac-4',
    name: 'Mrs. Ananya Dwivedi',
    subject: 'Biology (Class 11 & 12)',
    qualification: 'M.Sc Botany, B.Ed',
    experience: '10+ Years Teaching Experience',
    specialization: 'Genetics, Physiology & Diagram Accuracy for Boards',
    photoUrl: 'https://images.unsplash.com/photo-1580894732413-a70d2a09cbdd?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fac-5',
    name: 'Mr. Suresh Tripathi',
    subject: 'Accountancy & Business Studies (11 & 12)',
    qualification: 'M.Com, B.Ed',
    experience: '11+ Years Teaching Experience',
    specialization: 'Financial Accounting & Case Studies Mastery',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'fac-6',
    name: 'Ms. Priyanka Saxena',
    subject: 'Science & SST (Class 9 & 10)',
    qualification: 'M.Sc Physics, B.Ed',
    experience: '8+ Years Teaching Experience',
    specialization: 'Interactive Concept Building & Chapter Test Drills',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80'
  }
];

export const BATCHES_DATA: BatchInfo[] = [
  {
    id: 'b-10-cbse',
    classLevel: 'Class 10',
    board: 'CBSE / ICSE Board',
    subjects: 'Maths, Science & English',
    days: 'Monday to Saturday',
    timing: '4:00 PM – 6:00 PM',
    startDate: '1st of Every Month',
    mode: 'Offline (At Kakadeo Center)',
    seatsLeft: 4
  },
  {
    id: 'b-9-cbse',
    classLevel: 'Class 9',
    board: 'CBSE / ICSE / UP Board',
    subjects: 'Maths & Science',
    days: 'Monday to Friday',
    timing: '3:00 PM – 4:30 PM',
    startDate: 'Fresh Batch Starting Soon',
    mode: 'Offline (At Kakadeo Center)',
    seatsLeft: 6
  },
  {
    id: 'b-12-sci',
    classLevel: 'Class 12',
    board: 'CBSE / ISC / UP Board',
    subjects: 'Physics, Chemistry & Maths',
    days: 'Monday to Saturday',
    timing: '7:30 AM – 9:30 AM (Morning Batch)',
    startDate: 'Active Regular Batch',
    mode: 'Offline (At Kakadeo Center)',
    seatsLeft: 3
  },
  {
    id: 'b-12-bio',
    classLevel: 'Class 12',
    board: 'CBSE / ISC / UP Board',
    subjects: 'Physics, Chemistry & Biology',
    days: 'Monday to Saturday',
    timing: '5:30 PM – 7:30 PM (Evening Batch)',
    startDate: 'Active Regular Batch',
    mode: 'Offline (At Kakadeo Center)',
    seatsLeft: 5
  },
  {
    id: 'b-11-sci',
    classLevel: 'Class 11',
    board: 'CBSE / ISC / UP Board',
    subjects: 'Physics, Chemistry, Maths & Bio',
    days: 'Monday to Saturday',
    timing: '4:30 PM – 6:30 PM',
    startDate: 'New Foundation Batch',
    mode: 'Offline (At Kakadeo Center)',
    seatsLeft: 8
  },
  {
    id: 'b-12-com',
    classLevel: 'Class 12',
    board: 'CBSE / ISC Board',
    subjects: 'Accounts, Economics & Business Studies',
    days: 'Monday to Friday',
    timing: '5:00 PM – 6:30 PM',
    startDate: 'Active Regular Batch',
    mode: 'Offline (At Kakadeo Center)',
    seatsLeft: 5
  }
];

export const VERIFIED_RESULTS: ResultItem[] = [
  {
    id: 'res-1',
    studentName: 'Ananya Mishra',
    classLevel: 'Class 12',
    board: 'CBSE Board',
    year: '2024',
    score: '96.4%',
    school: 'DPS Kalyanpur, Kanpur'
  },
  {
    id: 'res-2',
    studentName: 'Utkarsh Srivastava',
    classLevel: 'Class 10',
    board: 'ICSE Board',
    year: '2024',
    score: '97.2%',
    school: 'Seth Anandram Jaipuria School, Kanpur'
  },
  {
    id: 'res-3',
    studentName: 'Rohan Gupta',
    classLevel: 'Class 12',
    board: 'UP Board',
    year: '2024',
    score: '94.8%',
    school: 'BNSD Shiksha Niketan, Kanpur'
  },
  {
    id: 'res-4',
    studentName: 'Shreya Tiwari',
    classLevel: 'Class 10',
    board: 'CBSE Board',
    year: '2024',
    score: '95.8%',
    school: 'Sir Padampat Singhania Education Centre, Kanpur'
  }
];

export const GENUINE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Rajesh Mishra',
    role: 'Parent',
    classInfo: 'Father of Ananya Mishra (Class 12)',
    board: 'CBSE Board',
    quote: 'The personal attention from Rajesh Sir in Physics helped my daughter improve her score from 70% in pre-boards to 96% in Class 12 Boards. Very disciplined environment in Kakadeo.',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Utkarsh Srivastava',
    role: 'Student',
    classInfo: 'Class 10 ICSE Student',
    board: 'ICSE Board',
    quote: 'Regular weekly test series and doubt clearing sessions made Maths and Science very easy for me. Apex Academy teachers explain every ICSE concept from scratch.',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Suman Gupta',
    role: 'Parent',
    classInfo: 'Mother of Rohan Gupta (Class 12)',
    board: 'UP Board',
    quote: 'Best board coaching in Kanpur for UP Board & CBSE students. They do not overload students with unwanted entrance pressure; they focus 100% on board concept mastery.',
    rating: 5
  }
];

export const FAQ_LIST: FaqItem[] = [
  {
    question: 'Which classes do you teach?',
    answer: 'We teach ONLY Classes 9, 10, 11 and 12. We do not teach primary school children or competitive non-school exams.'
  },
  {
    question: 'Which boards do you cover?',
    answer: 'We cover CBSE, ICSE / ISC, and UP Board (both English and Hindi medium batches for UP Board).'
  },
  {
    question: 'Which subjects are available?',
    answer: 'For Classes 9 & 10: Mathematics, Science, English, Hindi, and Social Science. For Classes 11 & 12: Physics, Chemistry, Mathematics, Biology, Accountancy, Economics, and Business Studies.'
  },
  {
    question: 'What are the batch timings?',
    answer: 'We have morning batches (7:30 AM – 9:30 AM) and evening batches (3:00 PM – 7:30 PM) so students can comfortably manage their school timings.'
  },
  {
    question: 'Is a demo class available?',
    answer: 'Yes! We offer 2 free trial demo classes for new students so parents and students can experience our teaching methodology before enrolling.'
  },
  {
    question: 'Where is the institute located in Kanpur?',
    answer: 'We are located at 117/N/88, Main Road Kakadeo, near Devki Cinema, Kanpur, UP 208025 — easily accessible from Swaroop Nagar, Kidwai Nagar, Kalyanpur, and Geeta Nagar.'
  },
  {
    question: 'How can I take admission or book a seat?',
    answer: 'You can submit the Online Admission Enquiry form on this website, call us directly at +91 98390 12345, or visit our Kakadeo center in person.'
  }
];

export const ABOUT_INSTITUTE = {
  aboutText: 'Apex Academy was founded in Kanpur with a single-minded goal: providing transparent, high-quality, concept-driven board education for students in Classes 9 to 12.',
  teachingApproach: 'We believe strong fundamentals build great results. Unlike overcrowded institutes that rush through syllabi, we maintain small batch sizes (max 25 students), complete the syllabus early, and conduct 3+ rounds of rigorous pre-board revisions.',
  experience: 'Over 12 years of dedicated coaching in Kanpur with a consistent track record of board top scorers in CBSE, ICSE & UP Board.',
  studentSupport: 'Daily 1-on-1 doubt resolution, printed formula booklets, past 10-year question bank analysis, and direct parent-teacher communications after every unit test.'
};
