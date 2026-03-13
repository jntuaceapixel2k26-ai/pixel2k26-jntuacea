// To use a per-event QR: add the image to src/assets/, import it here,
// and assign it to that event's registration.qr field.
import qrPaperPresentation from "@/assets/payment-qr.png";
import qrCodeDebugging from "@/assets/payment-qr.png";
import qrTechnicalQuiz from "@/assets/payment-qr.png";
import qrHackathon from "@/assets/payment-qr.png";
import qrTimeLimitedCoding from "@/assets/payment-qr.png";
import qrSqlQueryCracking from "@/assets/payment-qr.png";
import qrFreeFire from "@/assets/payment-qr.png";
import qrPhotography from "@/assets/payment-qr.png";
import qrNonTechQuiz from "@/assets/payment-qr.png";
import qrMemeCompetition from "@/assets/payment-qr.png";
import qrChess from "@/assets/payment-qr.png";
import qrReelCompetition from "@/assets/payment-qr.png";
import qrBgmi from "@/assets/payment-qr.png";

export interface EventRegistration {
  qr: string;
  alerts: string[];
  formLink: string;
}

export interface EventData {
  id: string;
  title: string;
  slug: string;
  category: "technical" | "non-technical";
  description: string;
  date: string;
  time: string;
  venue: string;
  prize: string;
  rules: string[];
  icon: string;
  registration: EventRegistration;
}

export const events: EventData[] = [
  {
    id: "paper-presentation",
    title: "Paper Presentation",
    slug: "paper-presentation",
    category: "technical",
    description: "The Technical Presentation Event is an intellectual and innovative platform where participants present their ideas, research, and knowledge on topics related to modern technology.Participants will prepare and present their topic using a PowerPoint presentation, explaining the concept, working principles, real-world applications, and future scope of the technology.This event promotes learning, creativity, and critical thinking while allowing participants to share their perspectives on how technology can shape the future.",
    date: "March 20, 2026",
    time: "10:00 AM - 1:00 PM",
    venue: "Computer Science Department, JNTUACEA Campus",
    prize: "₹xxxxx",
    rules: [
      "Team of 2-3 members allowed",
      "Presentation time: 10 minutes + 5 minutes Q&A",
      "PPT must be submitted 2 days before the event",
      "Topics must be related to current technology trends",
      "Plagiarism will lead to disqualification"
    ],
    icon: "📄",
    registration: {
      qr: qrPaperPresentation,
      alerts: [
        "Registration fee: ₹200 per team",
        "Abstract submission deadline: March 20, 2026",
        "PPT must be submitted 2 days before the event",
      ],
      formLink: "https://docs.google.com/forms/d/e/1FAIpQLSctKnrikKP9KwQZgtdVWpA5nj-cPQLX6hjqXYwNlJ8aZZK0Gw/viewform",
    },
  },
  {
    id: "bug-busters",
    title: "Bug Busters",
    slug: "bug-busters",
    category: "technical",
    description: "Find and fix bugs in given code snippets across multiple programming languages. Test your debugging skills under pressure with tricky logical and syntax errors.",
    date: "March 20, 2026",
    time: "2:00 PM - 4:00 PM",
    venue: "Computer Science Department, JNTUACEA Campus",
    prize: "₹1,200 (1st) | ₹800 (2nd)",
    rules: [
      "Individual participation only",
      "Languages: C, C++, Java, Python",
      "3 rounds with increasing difficulty",
      "No external resources allowed",
      "Time-based scoring"
    ],
    icon: "🐛",
    registration: {
      qr: qrCodeDebugging,
      alerts: [
        "Registration fee: ₹100 per participant",
        "Bring your college ID card",
        "Event starts sharp at 2:00 PM — be on time",
      ],
      formLink: "https://docs.google.com/forms/d/e/1FAIpQLSeY5XMVgVY-h7K1plqc_hPw2JmEG7eR9EvugmuFM9xPIcbvcg/viewform",
    },
  },
  {
    id: "technical-quiz",
    title: "CODE QUEST - (Technical quiz)",
    slug: "technical-quiz",
    category: "technical",
    description: "Welcome to Code Quest, an exciting individual technical quiz challenge designed to test your knowledge, analytical thinking, and problem-solving skills in the field of Computer Science.",
    date: "March 20, 2026",
    time: "10:00 AM - 12:30 PM",
    venue: "Computer Science Department, JNTUACEA Campus",
    prize: "🥇 1st Prize: ₹1000 |🥈 2nd Prize: ₹800",
    rules: [
      "Team of 2 members",
      "3 rounds: Written, Buzzer, Rapid Fire",
      "No electronic devices allowed",
      "Judge's decision is final",
      "Negative marking in written round"
    ],
    icon: "❓",
    registration: {
      qr: qrTechnicalQuiz,
      alerts: [
        "Registration fee: ₹150 per team",
        "Teams of 2 members only",
        "No electronic devices allowed during the quiz",
      ],
      formLink: "https://docs.google.com/forms/d/e/1FAIpQLScnhju2AgGCbMW5AuHOWec-v-3U21zOkmq16eO3zaGui6DiCw/viewform",
    },
  },
  {
    id: "hackathon",
    title: "Hackathon",
    slug: "hackathon",
    category: "technical",
    description: "24-hour coding marathon to build innovative solutions. Choose from given problem statements and develop a working prototype. Show your creativity and technical prowess!",
    date: "March 26-27, 2026",
    time: "10:00 AM (Day 1) - 10:00 AM (Day 2)",
    venue: "Innovation Hub, JNTUA Campus",
    prize: "₹25,000 (1st) | ₹15,000 (2nd) | ₹8,000 (3rd)",
    rules: [
      "Team of 3-5 members",
      "Problem statements revealed at the start",
      "Any tech stack allowed",
      "Must present a working demo",
      "Internet access provided",
      "Food and refreshments included"
    ],
    icon: "💻",
    registration: {
      qr: qrHackathon,
      alerts: [
        "Registration fee: ₹500 per team",
        "Teams of 3–5 members",
        "Bring laptops, chargers, and required hardware",
        "Food and accommodation provided during the 24-hour event",
      ],
      formLink: "https://forms.gle/placeholder-hackathon",
    },
  },
  {
    id: "time-limited-coding",
    title: "Time-Limited Coding",
    slug: "time-limited-coding",
    category: "technical",
    description: "Competitive programming challenge with time constraints. Solve algorithmic problems of varying difficulty in the shortest time. Speed and accuracy both matter!",
    date: "March 27, 2026",
    time: "10:00 AM - 1:00 PM",
    venue: "Computer Lab 1, JNTUA Campus",
    prize: "₹8,000 (1st) | ₹5,000 (2nd) | ₹3,000 (3rd)",
    rules: [
      "Individual participation only",
      "Languages: C, C++, Java, Python",
      "5-7 problems in 3 hours",
      "Online judge for evaluation",
      "Partial scoring available"
    ],
    icon: "⏱️",
    registration: {
      qr: qrTimeLimitedCoding,
      alerts: [
        "Registration fee: ₹100 per participant",
        "Individual participation only",
        "Online judge will be used — no external resources allowed",
      ],
      formLink: "https://forms.gle/placeholder-time-limited-coding",
    },
  },
  {
    id: "sql-query-cracking",
    title: "SQL Query Cracking",
    slug: "sql-query-cracking",
    category: "technical",
    description: "Master the art of database queries! Write complex SQL queries to solve real-world data problems. From basic SELECT to advanced joins and subqueries.",
    date: "March 27, 2026",
    time: "2:00 PM - 4:30 PM",
    venue: "Computer Lab 2, JNTUA Campus",
    prize: "₹6,000 (1st) | ₹3,500 (2nd) | ₹2,000 (3rd)",
    rules: [
      "Individual participation only",
      "MySQL/PostgreSQL syntax accepted",
      "3 rounds with increasing complexity",
      "Time-based scoring",
      "No reference materials allowed"
    ],
    icon: "🗃️",
    registration: {
      qr: qrSqlQueryCracking,
      alerts: [
        "Registration fee: ₹100 per participant",
        "Individual participation only",
        "MySQL/PostgreSQL syntax accepted",
      ],
      formLink: "https://forms.gle/placeholder-sql-query-cracking",
    },
  },
  {
    id: "free-fire",
    title: "Free Fire Tournament",
    slug: "free-fire",
    category: "non-technical",
    description: "Battle it out in the ultimate Free Fire showdown! Squad-based tournament with multiple rounds. Show your gaming skills and strategy to win exciting prizes.",
    date: "March 25, 2026",
    time: "3:00 PM - 6:00 PM",
    venue: "Gaming Arena, JNTUA Campus",
    prize: "₹10,000 (1st) | ₹5,000 (2nd) | ₹3,000 (3rd)",
    rules: [
      "Squad of 4 players",
      "Players must use their own devices",
      "Custom room matches",
      "Point-based scoring system",
      "Emulators not allowed"
    ],
    icon: "🔥",
    registration: {
      qr: qrFreeFire,
      alerts: [
        "Registration fee: ₹200 per squad",
        "Squad of exactly 4 players required",
        "Bring your own charged device — no charging facility guaranteed",
        "Emulators are strictly not allowed",
      ],
      formLink: "https://forms.gle/placeholder-free-fire",
    },
  },
  {
    id: "photography",
    title: "Photography Competition",
    slug: "photography",
    category: "non-technical",
    description: "Capture the essence of campus life, nature, or the fest itself! Submit your best photographs and let your creativity shine through the lens.",
    date: "March 25-26, 2026",
    time: "All Day",
    venue: "Across JNTUA Campus",
    prize: "₹5,000 (1st) | ₹3,000 (2nd) | ₹2,000 (3rd)",
    rules: [
      "Individual participation only",
      "Submit maximum 3 photographs",
      "Basic editing allowed, no heavy manipulation",
      "Photos must be taken during the fest",
      "DSLR and mobile both categories available"
    ],
    icon: "📸",
    registration: {
      qr: qrPhotography,
      alerts: [
        "Registration fee: ₹100 per participant",
        "Submit a maximum of 3 photographs",
        "Photos must be taken during the fest dates",
      ],
      formLink: "https://forms.gle/placeholder-photography",
    },
  },
  {
    id: "non-tech-quiz",
    title: "Non-Tech Quiz",
    slug: "non-tech-quiz",
    category: "non-technical",
    description: "General knowledge quiz covering current affairs, sports, entertainment, history, geography, and pop culture. Fun and intellectually stimulating!",
    date: "March 26, 2026",
    time: "2:00 PM - 4:00 PM",
    venue: "Seminar Hall 2, JNTUA Campus",
    prize: "₹6,000 (1st) | ₹3,500 (2nd) | ₹2,000 (3rd)",
    rules: [
      "Team of 2 members",
      "3 rounds: Written, Visual, Rapid Fire",
      "No electronic devices allowed",
      "Negative marking in round 1",
      "Judge's decision is final"
    ],
    icon: "🧠",
    registration: {
      qr: qrNonTechQuiz,
      alerts: [
        "Registration fee: ₹150 per team",
        "Teams of 2 members only",
        "No electronic devices during the quiz",
      ],
      formLink: "https://forms.gle/placeholder-non-tech-quiz",
    },
  },
  {
    id: "meme-competition",
    title: "Meme Competition",
    slug: "meme-competition",
    category: "non-technical",
    description: "Create the funniest and most relatable memes! Topics will be given on the spot. Let your humor and creativity flow. Best memes win prizes!",
    date: "March 26, 2026",
    time: "11:00 AM - 1:00 PM",
    venue: "Computer Lab 4, JNTUA Campus",
    prize: "₹4,000 (1st) | ₹2,500 (2nd) | ₹1,500 (3rd)",
    rules: [
      "Individual participation",
      "Create 5 memes on given topics",
      "No offensive or inappropriate content",
      "Original content only",
      "Judged on creativity and humor"
    ],
    icon: "😂",
    registration: {
      qr: qrMemeCompetition,
      alerts: [
        "Registration fee: ₹100 per participant",
        "Topics will be revealed on the spot",
        "No offensive or inappropriate content allowed",
      ],
      formLink: "https://forms.gle/placeholder-meme-competition",
    },
  },
  {
    id: "chess",
    title: "Chess Competition",
    slug: "chess",
    category: "non-technical",
    description: "Classic chess tournament with Swiss-system pairing. Test your strategic thinking against the best minds. All skill levels welcome!",
    date: "March 27, 2026",
    time: "10:00 AM - 5:00 PM",
    venue: "Recreation Hall, JNTUA Campus",
    prize: "₹5,000 (1st) | ₹3,000 (2nd) | ₹2,000 (3rd)",
    rules: [
      "Individual participation only",
      "Swiss-system pairing, 5 rounds",
      "15 minutes per player per game",
      "FIDE rules apply",
      "Touch-move rule enforced"
    ],
    icon: "♟️",
    registration: {
      qr: qrChess,
      alerts: [
        "Registration fee: ₹100 per participant",
        "Individual participation only",
        "FIDE rules apply — touch-move rule enforced",
      ],
      formLink: "https://forms.gle/placeholder-chess",
    },
  },
  {
    id: "reel-competition",
    title: "Reel Competition",
    slug: "reel-competition",
    category: "non-technical",
    description: "Create engaging and creative Instagram-style reels about college life, the fest, or given themes. Best reels with maximum creativity win!",
    date: "March 25-27, 2026",
    time: "Submit by 6:00 PM, March 27",
    venue: "Online Submission + JNTUA Campus",
    prize: "₹5,000 (1st) | ₹3,000 (2nd) | ₹2,000 (3rd)",
    rules: [
      "Individual or duo participation",
      "Reel duration: 30-90 seconds",
      "Must include #Pixel2026 hashtag",
      "No copyrighted music without license",
      "Judged on creativity, editing, and engagement"
    ],
    icon: "🎬",
    registration: {
      qr: qrReelCompetition,
      alerts: [
        "Registration fee: ₹100 per participant or duo",
        "Reel duration: 30–90 seconds",
        "Must include #Pixel2026 hashtag",
        "Submit by 6:00 PM on March 27",
      ],
      formLink: "https://forms.gle/placeholder-reel-competition",
    },
  },
  {
    id: "bgmi",
    title: "BGMI Tournament",
    slug: "bgmi",
    category: "non-technical",
    description: "Battlegrounds Mobile India tournament! Assemble your squad and compete in intense battle royale matches. Multiple rounds leading to the grand finale.",
    date: "March 26, 2026",
    time: "4:00 PM - 8:00 PM",
    venue: "Gaming Arena, JNTUA Campus",
    prize: "₹12,000 (1st) | ₹7,000 (2nd) | ₹4,000 (3rd)",
    rules: [
      "Squad of 4 players",
      "Players must use their own devices",
      "Custom room matches",
      "Point-based scoring (kills + placement)",
      "Emulators and triggers not allowed"
    ],
    icon: "🎮",
    registration: {
      qr: qrBgmi,
      alerts: [
        "Registration fee: ₹200 per squad",
        "Squad of exactly 4 players required",
        "Bring your own charged device",
        "Emulators and triggers are strictly not allowed",
      ],
      formLink: "https://forms.gle/placeholder-bgmi",
    },
  }
];

export const technicalEvents = events.filter(e => e.category === "technical");
export const nonTechnicalEvents = events.filter(e => e.category === "non-technical");
