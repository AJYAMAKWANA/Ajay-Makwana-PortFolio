// All the text and links on the site live here. Edit this file to update the portfolio.

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const playStore = (id: string) =>
  `https://play.google.com/store/apps/details?id=${id}&hl=en_IN`;

export const profile = {
  name: "Ajay Makwana",
  role: "React.js, TypeScript & Capacitor Developer",
  company: "PDRS Multitrade Pvt. Ltd.",
  location: "Maninagar, Ahmedabad",
  phone: "+91 98242 32491",
  phoneHref: "tel:+919824232491",
  email: "ajmakwana115@gmail.com",
  whatsapp: `https://wa.me/919824232491?text=${encodeURIComponent("Hi Ajay, I saw your portfolio.")}`,
  resume: asset("Ajay_Makwana_Resume.pdf"),
  photo: asset("images/profile.jpeg"),
  languages: ["English", "Gujarati", "Hindi"],
  strengths: ["Communication", "Problem solving", "Public speaking"],
  certification: "Introduction to Flutter, Simplilearn SkillUP (June 2026)",
  hobbies: ["Travelling", "Learning new technology", "Cricket"],
  education: [
    {
      title: "BSC",
      place: "M.P. Shah Arts & Science College, Saurashtra University",
      period: "2020 to 2023",
    },
    {
      title: "HSC (12th standard)",
      place: "Shree Darshan Vidhyalaya, Surendranagar",
      period: "2020",
    },
    {
      title: "SSC (10th standard)",
      place: "Shree Darshan Vidhyalaya, Surendranagar",
      period: "2018",
    },
  ],
};

export const links = {
  linkedin: "https://www.linkedin.com/in/ajay-makwana-608510230/",
  github: "https://github.com/AJYAMAKWANA",
  twitter: "https://x.com/makwana_aj1105",
  instagram: "https://www.instagram.com/ajay_makwana____/",
};

export interface ReactProject {
  id: string;
  title: string;
  kind: string;
  period: string;
  description: string;
  /** Who uses it, on what, and what they can do there */
  parts: { name: string; platforms: ("Web" | "App")[]; detail: string }[];
  stack: string[];
  icon: "people" | "hotel" | "tour";
  /** Icon and panel colour */
  color: string;
}

export const reactProjects: ReactProject[] = [
  {
    id: "officeguru",
    title: "OfficeGuru",
    kind: "HR and employee management",
    period: "September 2025 to March 2026",
    description:
      "Runs a company's daily HR work, from attendance to salary. The website and the Android app come from the same React code.",
    parts: [
      {
        name: "Employees",
        platforms: ["Web", "App"],
        detail:
          "Mark attendance with a selfie and location, apply for leave, see payslips, and use tasks and internal chat.",
      },
      {
        name: "Company",
        platforms: ["Web", "App"],
        detail:
          "Approve leave and work from home, run payroll, and manage staff, projects, tickets and reports.",
      },
      {
        name: "Super admin",
        platforms: ["Web", "App"],
        detail:
          "Manage every company on the platform, with subscriptions, billing, feature switches and audit logs.",
      },
    ],
    stack: ["React", "TypeScript", "Capacitor", "TanStack Query", "Zustand", "Tailwind CSS"],
    icon: "people",
    color: "#3b3fb6",
  },
  {
    id: "skylite",
    title: "SkyLite Hotel",
    kind: "Hotel booking platform",
    period: "March 2026 to present",
    description:
      "Guests reserve a room online and pay at the hotel, hotels run their bookings, and the company oversees the whole network. Built as part of a team.",
    parts: [
      {
        name: "Customer",
        platforms: ["Web", "App"],
        detail:
          "Search hotels with filters, pick a room, book, and verify ID with DigiLocker instead of paper.",
      },
      {
        name: "Partner",
        platforms: ["Web", "App"],
        detail:
          "Hotels manage bookings, room prices, guest invoices, restaurant orders and WhatsApp offers.",
      },
      {
        name: "Admin",
        platforms: ["Web"],
        detail:
          "The control room: review and approve new hotels, manage partner subscriptions, follow bookings, customers and revenue, answer complaints, and check every action in the audit log.",
      },
    ],
    stack: ["React", "TypeScript", "Capacitor", "Tailwind CSS", "Leaflet maps"],
    icon: "hotel",
    color: "#8a4b16",
  },
  {
    id: "yatrago",
    title: "YatraGo",
    kind: "B2B tour marketplace",
    period: "November 2026 to present",
    description:
      "Travel agents ask suppliers for tour rates, compare the offers and book, all in one place.",
    parts: [
      {
        name: "Agent",
        platforms: ["Web", "App"],
        detail:
          "Find packages, request rates, chat with suppliers, accept an offer and record payments.",
      },
      {
        name: "Supplier",
        platforms: ["Web", "App"],
        detail:
          "List packages, reply with offers, confirm bookings and upload travel vouchers.",
      },
      {
        name: "Admin",
        platforms: ["Web"],
        detail:
          "Manage agents, suppliers, packages, plans, bookings, invoices and support tickets.",
      },
    ],
    stack: ["React", "TypeScript", "Capacitor", "TanStack Query", "Zustand", "Tailwind CSS"],
    icon: "tour",
    color: "#0f6a80",
  },
];

export const experience = [
  {
    role: "React.js Developer",
    company: "PDRS Multitrade Pvt. Ltd.",
    period: "June 2025 to present",
    points: [
      "Build web apps in React.js and TypeScript, and ship the same code to Android with Capacitor.",
      "Connect native phone features such as camera, location and push notifications.",
      "Use AI tools such as Claude Code and Cursor for planning, coding, debugging and testing.",
    ],
  },
  {
    role: "Flutter Developer",
    company: "PDRS Multitrade Pvt. Ltd.",
    period: "July 2022 to May 2025",
    points: [
      "Worked on nine recharge, payment, healthcare and attendance apps in Flutter with GetX, two of them with over 5 million downloads each.",
      "Integrated native SDKs for payments, AEPS and KYC.",
      "Handled Play Store releases, from build and versioning to updates.",
    ],
  },
  {
    role: "Android Developer Intern",
    company: "Ayo Softech",
    period: "January to June 2022",
    points: ["Developed Android apps in Java with the Android SDK and took part in code reviews."],
  },
];

export interface Project {
  id: string;
  title: string;
  /** Short name shown under the icon on the phone */
  label: string;
  description: string;
  features: string[];
  /** When I worked on it; the release date is shown when this is missing */
  period?: string;
  /** First release on Google Play */
  released: string;
  /** Google Play download count, checked December 2026 */
  downloads?: string;
  url: string;
  icon: string;
}

export const projectGroups: { name: string; projects: Project[] }[] = [
  {
    name: "Recharge and payments",
    projects: [
      {
        id: "tradgo",
        title: "TradGo Recharge & Bill Payment",
        label: "TradGo",
        description:
          "One app for recharges, bill payments, money transfer, travel bookings and shopping.",
        features: [
          "Aadhaar Enabled Payment System (AEPS)",
          "Money transfer and KYC",
          "Flight, hotel and bus booking",
          "Gift cards and online shopping",
          "Native third-party SDK integration",
        ],
        period: "July 2022 to May 2025",
        released: "February 2022",
        downloads: "5M+",
        url: playStore("com.tradgo"),
        icon: asset("images/tradgo.webp"),
      },
      {
        id: "tradgo-distributor",
        title: "Tradgo Distributor",
        label: "Distributor",
        description:
          "Lets distributors register retailers, handle their payment requests and run multi-level recharge distribution.",
        features: [
          "Retailer registration and live retailer list",
          "Payment requests with history and status",
          "Mobile, DTH and data card recharge",
        ],
        released: "July 2023",
        downloads: "10K+",
        url: playStore("com.new_tradgo_distributor"),
        icon: asset("images/tradgo_distributor.webp"),
      },
      {
        id: "recharge-commission",
        title: "Mobile Recharge Commission App",
        label: "Commission",
        description:
          "Prepaid mobile and DTH recharge where retailers earn a commission on every transaction.",
        features: [
          "Commission on each recharge",
          "Instant refunds on failed transactions",
          "Refer and earn",
          "24x7 live chat support",
        ],
        period: "November 2023 to May 2025",
        released: "November 2022",
        downloads: "10M+",
        url: playStore("com.FreeRechargeApp"),
        icon: asset("images/mobile_recharge_commision.webp"),
      },
      {
        id: "recharge-infotech",
        title: "Recharge Infotech",
        label: "Infotech",
        description:
          "Mobile, DTH and utility bill payments, with plan browsing and due-date reminders.",
        features: [
          "Recommended plans, data packs and top-ups",
          "Electricity, water, gas and broadband bills",
          "Receipts for completed payments",
        ],
        released: "April 2024",
        url: playStore("com.newRechargeInfotech"),
        icon: asset("images/recharge_infotech.webp"),
      },
      {
        id: "zapptech",
        title: "Zapptech",
        label: "Zapptech",
        description:
          "Everyday recharge and bill payment with cashback on successful transactions.",
        features: [
          "Prepaid recharge across all operators",
          "Postpaid, DTH and utility bills",
          "Instant cashback",
        ],
        released: "August 2024",
        url: playStore("com.zapptech"),
        icon: asset("images/zeptech.webp"),
      },
    ],
  },
  {
    name: "Health",
    projects: [
      {
        id: "health-care-anywhere",
        title: "Health Care Anywhere",
        label: "Health Care",
        description:
          "Patients book doctors, order medicines and keep their health records in one place.",
        features: [
          "Real-time doctor availability and booking",
          "Prescription upload and medicine delivery",
          "Live order tracking and refill reminders",
          "Payment by UPI, card or wallet",
        ],
        released: "February 2025",
        url: playStore("com.doctorplusmedicare"),
        icon: asset("images/helth_care.webp"),
      },
      {
        id: "doctor4you",
        title: "Doctor4You",
        label: "Doctor4You",
        description:
          "Doctor appointments from home, designed for patients in rural areas who would otherwise travel and queue to book.",
        features: [
          "Doctors across specialties",
          "Instant confirmation and reminders",
          "Simple interface for all age groups",
        ],
        released: "July 2024",
        url: playStore("com.mdocfinder"),
        icon: asset("images/doctor4you.webp"),
      },
    ],
  },
  {
    name: "Business tools",
    projects: [
      {
        id: "tradgo-partners",
        title: "TradGo Partners",
        label: "Partners",
        description:
          "Connects local service providers, from plumbers to salons, with customers nearby.",
        features: [
          "Business registration and online listing",
          "Nearby service discovery",
          "Direct contact between customer and provider",
        ],
        period: "September 2022 to July 2024",
        released: "November 2022",
        downloads: "50K+",
        url: playStore("com.tradgobusiness"),
        icon: asset("images/tradgo_business.webp"),
      },
      {
        id: "pdrs-attendance",
        title: "PDRS Attendance",
        label: "Attendance",
        description:
          "Field and on-site staff mark attendance from their phone while supervisors follow it in real time.",
        features: [
          "GPS location capture",
          "Offline storage with online sync",
          "Employee, supervisor and admin roles",
          "Monthly and yearly reports for payroll",
        ],
        released: "September 2024",
        url: playStore("com.pdrs_Attendance"),
        icon: asset("images/pdrs_attendance.webp"),
      },
    ],
  },
];

export const allProjects = projectGroups.flatMap((group) => group.projects);

export const skillGroups = [
  {
    name: "Web",
    skills: ["React.js", "TypeScript", "JavaScript", "Tailwind CSS", "TanStack Query", "Zustand"],
  },
  {
    name: "Mobile",
    skills: ["Capacitor", "Flutter", "Dart", "GetX", "Android (Java)"],
  },
  {
    name: "Data and services",
    skills: ["REST APIs", "Axios", "Firebase", "Push notifications", "SQLite"],
  },
  {
    name: "AI tools",
    skills: ["Claude Code", "Cursor", "Google Antigravity", "OpenAI Codex"],
  },
  {
    name: "Other tools",
    skills: ["Git", "Android Studio", "VS Code", "Postman"],
  },
];
