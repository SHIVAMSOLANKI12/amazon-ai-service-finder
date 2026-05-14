export type ProfileCategory = "developer" | "entrepreneur" | "student" | "entertainment" | "business_owner";

export interface Option {
  id: string;
  label: string;
  value: string;
  nextId: string | "result"; 
  scores?: Partial<Record<ProfileCategory, number>>;
}

export interface Question {
  id: string;
  question: string;
  description?: string;
  options: Option[];
  category?: string;
}

export const QUESTIONS: Record<string, Question> = {
  // --- PHASE 1: IDENTITY ---
  q1: {
    id: "q1",
    question: "How would you describe your primary role?",
    description: "This helps us calibrate the neural engine to your specific needs.",
    options: [
      { id: "o1", label: "Software Engineer / Tech Lead", value: "dev", nextId: "dev_path_1", scores: { developer: 10 } },
      { id: "o2", label: "Founder / Startup Builder", value: "founder", nextId: "ent_path_1", scores: { entrepreneur: 10 } },
      { id: "o3", label: "Student / Lifelong Learner", value: "student", nextId: "edu_path_1", scores: { student: 10 } },
      { id: "o4", label: "Content Creator / Consumer", value: "media", nextId: "entmnt_path_1", scores: { entertainment: 10 } },
      { id: "o5", label: "Established Business Owner", value: "biz", nextId: "biz_path_1", scores: { business_owner: 10 } },
    ],
  },

  // --- DEV PATH ---
  dev_path_1: {
    id: "dev_path_1",
    question: "What's your primary tech stack focus?",
    options: [
      { id: "d1", label: "Cloud Native / Microservices", value: "cloud", nextId: "shared_tech", scores: { developer: 5, business_owner: 2 } },
      { id: "d2", label: "AI / Machine Learning", value: "ai", nextId: "shared_tech", scores: { developer: 8, entrepreneur: 3 } },
      { id: "d3", label: "Fullstack / Web Apps", value: "web", nextId: "shared_tech", scores: { developer: 5 } },
    ],
  },

  // --- ENTREPRENEUR PATH ---
  ent_path_1: {
    id: "ent_path_1",
    question: "What stage is your venture in?",
    options: [
      { id: "e1", label: "Ideation / Pre-seed", value: "early", nextId: "shared_biz", scores: { entrepreneur: 5, student: 2 } },
      { id: "e2", label: "Scaling / Growth", value: "growth", nextId: "shared_biz", scores: { entrepreneur: 8, business_owner: 4 } },
    ],
  },

  // --- STUDENT PATH ---
  edu_path_1: {
    id: "edu_path_1",
    question: "What are you currently focused on learning?",
    options: [
      { id: "s1", label: "Computer Science / AI", value: "cs", nextId: "shared_lifestyle", scores: { student: 5, developer: 4 } },
      { id: "s2", label: "Business / Marketing", value: "biz", nextId: "shared_lifestyle", scores: { student: 5, entrepreneur: 3 } },
      { id: "s3", label: "Arts / Humanities", value: "arts", nextId: "shared_lifestyle", scores: { student: 5, entertainment: 2 } },
    ],
  },

  // --- ENTERTAINMENT PATH ---
  entmnt_path_1: {
    id: "entmnt_path_1",
    question: "How do you prefer to consume content?",
    options: [
      { id: "m1", label: "Binge-watching Series", value: "video", nextId: "shared_lifestyle", scores: { entertainment: 8 } },
      { id: "m2", label: "Deep-dive Audiobooks", value: "audio", nextId: "shared_lifestyle", scores: { entertainment: 5, student: 3 } },
      { id: "m3", label: "Competitive Gaming", value: "gaming", nextId: "shared_lifestyle", scores: { entertainment: 7, developer: 2 } },
    ],
  },

  // --- BUSINESS OWNER PATH ---
  biz_path_1: {
    id: "biz_path_1",
    question: "What is your primary revenue channel?",
    options: [
      { id: "b1", label: "E-commerce / Retail", value: "retail", nextId: "shared_biz", scores: { business_owner: 8, entrepreneur: 3 } },
      { id: "b2", label: "B2B / Professional Services", value: "b2b", nextId: "shared_biz", scores: { business_owner: 7, developer: 2 } },
    ],
  },

  // --- SHARED PATHS ---
  shared_tech: {
    id: "shared_tech",
    question: "How important is automated scaling to your workflow?",
    options: [
      { id: "t1", label: "Non-negotiable / Mission Critical", value: "critical", nextId: "q5", scores: { developer: 5, business_owner: 5 } },
      { id: "t2", label: "Important for cost-saving", value: "cost", nextId: "q5", scores: { developer: 3, entrepreneur: 4 } },
    ],
  },

  shared_biz: {
    id: "shared_biz",
    question: "What is your biggest operational bottleneck?",
    options: [
      { id: "ob1", label: "Logistics & Fulfillment", value: "logistics", nextId: "q5", scores: { business_owner: 8, entrepreneur: 4 } },
      { id: "ob2", label: "Customer Acquisition", value: "marketing", nextId: "q5", scores: { entrepreneur: 6, business_owner: 3 } },
    ],
  },

  shared_lifestyle: {
    id: "shared_lifestyle",
    question: "Where do you do most of your 'focused' work?",
    options: [
      { id: "l1", label: "Home Office / Studio", value: "home", nextId: "q5", scores: { developer: 3, entrepreneur: 3, student: 2 } },
      { id: "l2", label: "On the go / Commuting", value: "mobile", nextId: "q5", scores: { student: 5, entertainment: 4 } },
    ],
  },

  q5: {
    id: "q5",
    question: "What's your stance on early-access AI features?",
    options: [
      { id: "q5_1", label: "I want everything 'beta' immediately", value: "early", nextId: "q6", scores: { developer: 6, entrepreneur: 5 } },
      { id: "q5_2", label: "I prefer stable, proven solutions", value: "stable", nextId: "q6", scores: { business_owner: 6, student: 3 } },
    ],
  },

  q6: {
    id: "q6",
    question: "How many collaborators are in your typical circle?",
    options: [
      { id: "q6_1", label: "Just me (Solo)", value: "solo", nextId: "q7", scores: { student: 5, entertainment: 3 } },
      { id: "q6_2", label: "Small team (2-10)", value: "small", nextId: "q7", scores: { entrepreneur: 6, developer: 4 } },
      { id: "q6_3", label: "Large organization (10+)", value: "large", nextId: "q7", scores: { business_owner: 8 } },
    ],
  },

  q7: {
    id: "q7",
    question: "Which ecosystem do you currently lean towards?",
    options: [
      { id: "q7_1", label: "Open Source / Independent", value: "open", nextId: "q8", scores: { developer: 6, student: 3 } },
      { id: "q7_2", label: "Fully Integrated / Unified", value: "unified", nextId: "q8", scores: { business_owner: 5, entertainment: 5 } },
    ],
  },

  q8: {
    id: "q8",
    question: "What's your primary device for high-bandwidth tasks?",
    options: [
      { id: "q8_1", label: "Custom High-End Workstation", value: "workstation", nextId: "q9", scores: { developer: 7, entertainment: 4 } },
      { id: "q8_2", label: "Mobile / Ultrabook", value: "mobile", nextId: "q9", scores: { entrepreneur: 5, student: 5 } },
    ],
  },

  q9: {
    id: "q9",
    question: "How do you measure success for a digital service?",
    options: [
      { id: "q9_1", label: "Return on Investment (ROI)", value: "roi", nextId: "q10", scores: { business_owner: 8, entrepreneur: 6 } },
      { id: "q9_2", label: "Time Saved / Quality of Life", value: "qol", nextId: "q10", scores: { student: 6, entertainment: 7 } },
    ],
  },

  q10: {
    id: "q10",
    question: "Final check: What is your appetite for technical complexity?",
    options: [
      { id: "q10_1", label: "High - I enjoy tweaking every detail", value: "high", nextId: "result", scores: { developer: 8 } },
      { id: "q10_2", label: "Low - I want it to 'just work'", value: "low", nextId: "result", scores: { entertainment: 6, business_owner: 5 } },
    ],
  },
};


