/**
 * Centralized Personal Portfolio Configuration — Single Source of Truth
 *
 * All professional information is strictly sourced from:
 *   1. Sai-Suman-Dey-CV.pdf
 *   2. Original index.html
 *
 * To update your portfolio in the future, edit this file only.
 * Leave optional URL fields empty ("") if not yet published — empty links
 * are automatically hidden or labeled honestly instead of creating dead links.
 */

export const SITE_CONFIG = {
  brand: {
    monogram: "SD",
    name: "SAI SUMAN DEY",
    shortName: "Sai Suman Dey",
    handle: "Rekki",
    tagline: "Building ideas into digital experiences.",
    siteUrl: "https://saisumandey.pages.dev", // Update to your custom domain once connected
  },

  person: {
    fullName: "Sai Suman Dey",
    nickname: "Rekki",
    status: "Fresher · Open to opportunities",
    location: "Bhayandar, Maharashtra, India",
    city: "Bhayandar",
    country: "India",
    email: "saisumandey@outlook.com",
    phoneDisplay: "(+91) 8591628086",
    phoneHref: "+918591628086",
    cvPath: "assets/docs/Sai-Suman-Dey-CV.pdf",
    cvFilename: "Sai-Suman-Dey-CV.pdf",
    photo: {
      webp800: "assets/images/profile-800.webp",
      jpg800: "assets/images/profile-800.jpg",
      webp480: "assets/images/profile-480.webp",
      jpg480: "assets/images/profile-480.jpg",
      avatar256: "assets/images/profile-avatar-256.webp",
      alt: "Portrait of Sai Suman Dey (Rekki)",
    },
  },

  roles: [
    "Entrepreneur",
    "Digital Business Owner",
    "Technology Enthusiast",
    "Aspiring Developer",
    "Creative Problem Solver",
  ],

  heroIntro:
    "I'm a motivated fresher based in Bhayandar, Maharashtra, with hands-on project exposure across digital business operations, online marketing, web development, and Python automation. I enjoy turning practical ideas into useful digital experiences.",

  about: {
    lead:
      "I’m a motivated and adaptable fresher with practical exposure to online business operations, customer engagement, digital product oversight, and promotional activities.",
    paragraphs: [
      "My work sits at the intersection of business management, digital marketing, and technology. Through independent projects like SOMA Marketplace, SCANIFY TOOLS, POPFINITY, and Telegram bot automation, I have been learning how ideas move from concept to working digital products.",
      "I value clear problem-solving, practical execution, and continuous learning—whether I am organizing product pricing, communicating with customers, experimenting with HTML, CSS, and JavaScript, or exploring Python and Telethon automation.",
    ],
    focusAreas: [
      {
        title: "Digital Business",
        description: "Online marketplace operations, product management, pricing, and customer care.",
      },
      {
        title: "Web & Games",
        description: "Building web-based utilities and mobile-friendly HTML5 experiences with HTML, CSS, and JavaScript.",
      },
      {
        title: "Automation",
        description: "Exploring Telegram bots, group management, and deployment workflows with Python, Telethon, Flask, and Docker.",
      },
      {
        title: "Marketing & Content",
        description: "Digital marketing, media planning, social media management, and creative content.",
      },
    ],
  },

  /**
   * Verified social links only.
   * Add your GitHub or Telegram URL here when ready — empty values stay hidden.
   */
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "sai-suman-dey",
      url: "https://www.linkedin.com/in/sai-suman-dey-9b664339a/",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@rekki_44",
      url: "https://www.instagram.com/rekki_44/",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "",
      url: "", // Add your real GitHub profile URL when ready
    },
    {
      id: "telegram",
      label: "Telegram",
      handle: "",
      url: "", // Add your real Telegram URL when ready
    },
  ],

  /**
   * Skills sourced strictly from Sai-Suman-Dey-CV.pdf and original index.html.
   * No invented proficiency percentages or ratings.
   */
  skillGroups: [
    {
      id: "marketing",
      title: "Digital Marketing & Media",
      subtitle: "From CV",
      icon: "megaphone",
      skills: [
        "Digital Marketing",
        "Marketing",
        "Media Planning",
        "Social Media Management",
        "Content Creation",
      ],
    },
    {
      id: "business",
      title: "Business & Customer Operations",
      subtitle: "From CV",
      icon: "briefcase",
      skills: [
        "Business Management",
        "Customer Care",
        "Customer Care Executive",
        "Online Business Operations",
        "Computer Skills (Basic)",
      ],
    },
    {
      id: "web",
      title: "Web Development",
      subtitle: "From portfolio & projects",
      icon: "code",
      skills: ["HTML", "CSS", "JavaScript", "HTML5 Game Exploration"],
    },
    {
      id: "automation",
      title: "Python & Automation",
      subtitle: "From portfolio & CV projects",
      icon: "terminal",
      skills: ["Python", "Telethon", "Telegram Bot Automation", "Flask (Deployment)", "Docker (Deployment)"],
    },
  ],

  projectCategories: [
    { id: "all", label: "All" },
    { id: "business", label: "Business" },
    { id: "web", label: "Web & Games" },
    { id: "automation", label: "Automation" },
  ],

  /**
   * Personal & Entrepreneurial Projects (kept distinct from formal employment).
   * liveUrl & githubUrl are intentionally empty until real URLs are published.
   */
  projects: [
    {
      id: "soma-marketplace",
      title: "SOMA Marketplace",
      category: "business",
      categoryLabel: "E-commerce & Digital Business",
      duration: "40 Months",
      status: "Independent Business Project",
      image: "assets/images/projects/soma-marketplace.svg",
      imageAlt: "SOMA Marketplace digital storefront UI illustration",
      summary:
        "Developed and managed an online digital marketplace—handling product management, pricing, customer communication, promotional campaigns, and day-to-day online operations.",
      description:
        "SOMA Marketplace is a long-running digital business initiative focused on operating an online marketplace. It provided sustained, hands-on exposure to digital product oversight, pricing strategy, customer support, digital marketing, and managing daily online operations.",
      highlights: [
        "Worked on developing and managing an online digital marketplace.",
        "Explored product management, pricing, and customer communication.",
        "Worked on digital marketing and promotional activities.",
        "Managed online business operations end to end.",
      ],
      technologies: ["E-commerce", "Product Management", "Digital Marketing", "Customer Care", "Operations"],
      liveUrl: "",
      githubUrl: "",
    },
    {
      id: "popfinity",
      title: "POPFINITY",
      category: "web",
      categoryLabel: "Game Development",
      duration: "3 Weeks",
      status: "In Progress",
      image: "assets/images/projects/popfinity.svg",
      imageAlt: "POPFINITY mobile-friendly HTML5 bubble shooter illustration",
      summary:
        "Developing a mobile-friendly HTML5 Bubble Shooter game while exploring game design, core gameplay mechanics, user experience, and browser-based technologies.",
      description:
        "POPFINITY is an ongoing game development project built around a mobile-friendly HTML5 Bubble Shooter experience. Through this build, I am actively learning interactive game loops, touch-friendly controls, gameplay feel, and web game architecture.",
      highlights: [
        "Working on developing a mobile-friendly HTML5 game.",
        "Exploring game design, gameplay mechanics, and user experience.",
        "Learning web technologies and browser-based game development.",
      ],
      technologies: ["HTML5", "CSS", "JavaScript", "Game Design", "Mobile UX"],
      liveUrl: "",
      githubUrl: "",
    },
    {
      id: "scanify-tools",
      title: "SCANIFY TOOLS",
      category: "web",
      categoryLabel: "Digital Tools Platform",
      duration: "14 Months",
      status: "Personal Web Project",
      image: "assets/images/projects/scanify-tools.svg",
      imageAlt: "SCANIFY TOOLS web-based multi-tool platform illustration",
      summary:
        "Built a web-based multi-tool utility platform using HTML, CSS, and JavaScript with a strong focus on clean, user-friendly design and practical browser functionality.",
      description:
        "SCANIFY TOOLS is a web-based multi-tool platform designed to keep everyday digital utilities simple and accessible. Working on the platform helped deepen my practical understanding of frontend layout, interactivity, and usability.",
      highlights: [
        "Worked on developing a web-based multi-tool platform.",
        "Explored HTML, CSS, and JavaScript in a practical multi-view build.",
        "Focused on user-friendly design and straightforward functionality.",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "UI/UX Design", "Web Utilities"],
      liveUrl: "",
      githubUrl: "",
    },
    {
      id: "telegram-bots",
      title: "Telegram Bot Development",
      category: "automation",
      categoryLabel: "Automation & Bots",
      duration: "15 Months",
      status: "Personal Automation Project",
      image: "assets/images/projects/telegram-bots.svg",
      imageAlt: "Telegram bot automation architecture with Python, Telethon, Flask, and Docker",
      summary:
        "Explored Telegram bot automation and group management using Python and Telethon, along with containerized deployment workflows using Flask and Docker.",
      description:
        "An independent exploration into messaging automation and tooling on Telegram. Using Python and the Telethon library, I worked on automated workflows and group management features, and explored hosting and deployment concepts with Flask and Docker.",
      highlights: [
        "Explored Telegram bot development using Python and Telethon.",
        "Worked on bot automation and group management workflows.",
        "Explored deployment using Flask and Docker.",
      ],
      technologies: ["Python", "Telethon", "Automation", "Flask", "Docker"],
      liveUrl: "",
      githubUrl: "",
    },
  ],

  /**
   * Optional future business initiatives (NOT included on CV or original HTML).
   * Uncomment and fill with accurate descriptions whenever ready:
   *   - SOMA Enterprises
   *   - SOMA Flix
   *   - SOMA Labs
   */
  employmentNote: {
    title: "Formal Employment",
    status: "Fresher",
    body:
      "I am currently a fresher with no formal corporate employment listed on my CV. All durations shown in my journey reflect hands-on independent, entrepreneurial, and personal learning projects.",
  },

  education: [
    {
      credential: "10th Standard (SSC)",
      year: "2020",
      location: "Maharashtra, India",
      medium: "Hindi Medium",
    },
  ],

  languages: ["Hindi", "English"],

  hobbies: [
    "Learning New Technologies",
    "Exploring Business Ideas",
    "Digital Marketing & Content Creation",
  ],

  resumeSummary:
    "A motivated and diligent professional with expertise in business management, digital marketing, technology, and entrepreneurship. Demonstrates practical experience in managing online business operations, customer engagement, digital product oversight, and operational tasks. Possesses strong problem-solving skills, adaptability, and a commitment to continuous learning. Proven ability to embrace new challenges and contribute effectively to organizational growth and success.",

  /**
   * Contact Form Configuration
   * Leave `endpoint` empty ("") to use the built-in mailto draft fallback
   * (zero fake backend submissions).
   *
   * Option A (Built-in Cloudflare Pages Function — already included at functions/api/contact.js):
   *   1. Add RESEND_API_KEY and CONTACT_TO_EMAIL as Encrypted Secrets in Cloudflare Pages.
   *   2. Set `endpoint: "/api/contact"` below.
   *
   * Option B (Zero-backend third-party service like Formspree):
   *   1. Create a free form at https://formspree.io.
   *   2. Paste the endpoint URL below (e.g. "https://formspree.io/f/your-id").
   *   3. Add "https://formspree.io" to `connect-src` in public/_headers.
   */
  contactForm: {
    endpoint: "/api/contact",
    providerLabel: "Resend Email",
    cooldownSeconds: 15,
  },
};
