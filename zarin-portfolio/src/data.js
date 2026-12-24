// All portfolio content lives here.
// Update your info by editing these values — no need to touch any component.
// Content follows the CV (December 2026).

export const PROFILE = {
  name: { first: "Zarin Tasnim", last: "Raisa" },
  tag: "CSE Graduate — Cybersecurity & Digital Forensics Research",
  title: "Early-Career Researcher in Digital Forensics and Trustworthy Machine Learning",
  desc: "Computer Science and Engineering graduate from BRAC University (2026) focused on cybersecurity and digital forensics. My research spans AI-generated multimedia evidence analysis and hardware-rooted trust for federated learning, with a long-term goal of a PhD and a research career.",
  status: [
    { label: "BSc CSE, BRAC University (2026)", dot: true },
    { label: "Research Assistant, SRB Global Research Institute" },
    { label: "Best Oral Presentation, CASH 5.0 2026" },
    { label: "Dhaka, Bangladesh" },
  ],
};

export const ABOUT = {
  paragraphs: [
    "I am a Computer Science and Engineering graduate from BRAC University (2026) focused on cybersecurity and digital forensics. My research spans AI-generated multimedia evidence analysis and hardware-rooted trust for federated learning, supported by a background in networking (Cisco CCNA) and ethical hacking.",
    "I aim to contribute to cybersecurity research and digital investigations, strengthening digital evidence practices and identifying emerging threats, with a long-term goal of a PhD and a research career.",
  ],
  interests: [
    "Digital forensics",
    "Multimedia forensics",
    "Network forensics with AI",
    "AI-assisted cybercrime investigation",
    "OSINT and threat intelligence",
    "Trustworthy and secure machine learning",
    "Blockchain and applied cryptography",
  ],
  highlights: [
    { tag: "THESIS", title: "DLTF: Hardware-Rooted Trust for Federated Learning", sub: "TPM 2.0 attestation, reputation engine, smart-contract ban ledger" },
    { tag: "PUBLICATIONS", title: "1 Conference Paper + 2 Review Articles", sub: "NSysS '26 (ACM); multimedia forensics, AI-powered cyber defense" },
    { tag: "AWARD", title: "Best Oral Presentation, CASH 5.0 2026", sub: "Eudoxia Research University, USA" },
    { tag: "RESEARCH", title: "Research Assistant", sub: "SRB Global Research Institute, since September 2026" },
  ],
};

export const EDUCATION = [
  {
    degree: "BSc in Computer Science and Engineering",
    school: "BRAC University, Bangladesh",
    period: "2021 to 2026 (graduated August 2026)",
    detail: "CGPA 3.21/4.00",
  },
  {
    degree: "Mathematics (transferred to BRAC University)",
    school: "Shahjalal University of Science and Technology, Bangladesh",
    period: "2019 to 2021",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    school: "Paramount School and College (English Medium), Bangladesh",
    period: "2019",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    school: "Paramount School and College (English Medium), Bangladesh",
    period: "2017",
  },
];

export const PUBLICATIONS = [
  {
    title: "Hardware-Rooted Persistent Reputation for Federated Learning",
    authors: "Faiyaz, T. A., Shad, S. H., Raisa, Z. T., Ahad, A., Bhoumik, P., & Ferdous, M. S.",
    venue: "Proceedings of the 13th International Conference on Next Generation Computing, Communication, Systems and Security (NSysS '26), ACM, 96-103",
    year: "2026",
    status: "Conference paper",
    note: "My contribution: I proposed the reputation engine and worked with a teammate on the blockchain integration.",
    link: "https://doi.org/10.1145/3872188.3872198",
  },
  {
    title: "From Cloud Complexity to Intelligent Cyber Resilience Through AI-Powered Defense and Strengthened Digital Governance",
    authors: "Raisa, Z. T.",
    venue: "Central Asian Journal of Mathematical Theory and Computer Sciences, 8(1), 61-72",
    year: "2027",
    status: "Review article",
  },
  {
    title: "Forensic Detection, Timeline Reconstruction, and Model Attribution of AI-Generated and Manipulated Multimedia Evidence: A Cross-Modal Review of Methods, Limits, and Legal Admissibility",
    authors: "Raisa, Z. T.",
    venue: "Journal of Ai ML DL, 2(1), 1-18, 11018",
    year: "2026",
    status: "Review article",
    link: "https://doi.org/10.25163/ai.2111018",
  },
];

export const RESEARCH = [
  {
    role: "BSc Thesis — DLTF: Decentralized Learning Trust Federation",
    org: "BRAC University",
    period: "June 2025 to August 2026",
    meta: "Supervisor: Partha Bhoumik · Co-supervisor: Prof. Dr. Md Sadek Ferdous",
    desc: "In a four-member team, we built a framework that uses TPM 2.0 hardware attestation to bind reputation and sanctions to a device in federated learning, so a misbehaving client cannot re-register under a new identity. I proposed the reputation engine, merging established reputation formulas into one scoring model, and worked with a teammate on the blockchain integration. The system was evaluated against label-flipping, backdoor, and Sybil attacks.",
    tags: ["Python", "TPM 2.0", "Federated Learning", "Smart Contracts", "Bayesian Statistics"],
    link: "https://github.com/ZarinTasnimRaisa/DLTF-Hardware-Rooted-Trust-Lifecycle-for-Federated-Learning",
    linkLabel: "View Code",
  },
  {
    role: "Research Assistant",
    org: "SRB Global Research Institute",
    period: "September 2026 to Present",
    desc: "Conduct literature reviews and support research proposal and manuscript preparation; collect, manage and statistically analyse research data; and contribute to scientific writing, publication support and conference presentations.",
    tags: ["Literature Review", "Data Analysis", "Scientific Writing"],
  },
  {
    role: "Volunteer",
    org: "Frontier Research and Innovation Foundation",
    desc: "Supported collaborative and multidisciplinary research projects and took part in seminars, workshops and research meetings.",
    tags: ["Research Collaboration"],
  },
];

export const CONFERENCES = [
  {
    title: "Oral Presentation, CASH 5.0 2026",
    org: "Eudoxia Research University, USA",
    date: "27 to 28 November 2026",
    desc: "Presented the review article \"Forensic Detection, Timeline Reconstruction, and Model Attribution of AI-Generated and Manipulated Multimedia Evidence.\"",
    award: "Best Oral Presentation Award",
  },
  {
    title: "Oral Presentation, Mediterranean Scientific Research Congress",
    org: "Eastern Mediterranean University",
    date: "4 to 5 December 2026",
    desc: "Presented the review article \"From Cloud Complexity to Intelligent Cyber Resilience Through AI-Powered Defense and Strengthened Digital Governance.\"",
  },
];

export const SKILLS = [
  { category: "Security and Forensics", items: ["Kali Linux", "Wireshark", "Nmap", "Burp Suite", "Metasploit", "OpenSSL", "TryHackMe", "Cryptography"] },
  { category: "Networking", items: ["TCP/IP", "VLAN", "OSPF", "ACL", "NAT", "DHCP", "DNS", "Cisco Packet Tracer (CCNA)"] },
  { category: "Machine Learning and Research", items: ["Federated Learning", "TPM Attestation", "Blockchain & Smart Contracts", "Bayesian Statistics", "OpenCV", "Jupyter"] },
  { category: "Programming and Development", items: ["Python", "C", "JavaScript", "PHP", "React.js", "Node.js", "MongoDB", "MySQL", "Git", "Linux"] },
];

export const PROJECTS = [
  {
    title: "American Sign Language Recognition",
    desc: "Built a gesture classifier from image input, covering preprocessing, training, and evaluation; improved accuracy through iterative feature engineering.",
    tags: ["Python", "Machine Learning", "OpenCV"],
    link: null,
    linkLabel: "ML Project",
  },
  {
    title: "PothChola — Travel Companion App for Bangladesh",
    desc: "Built a full-stack travel platform with interactive maps, safety-zone overlays, booking, and a Gemini-powered chatbot in a four-member team.",
    tags: ["MERN Stack", "Gemini API"],
    link: "https://poth-chola.vercel.app",
    linkLabel: "View Live",
  },
  {
    title: "Project X and Learnify — Integrated Student Service Platforms",
    desc: "Built campus platforms for parking, bus booking, clash-aware routine generation, cafeteria ordering, and a student forum.",
    tags: ["MERN Stack"],
    link: "https://github.com/ZarinTasnimRaisa/ProjectX",
    linkLabel: "View Code",
  },
  {
    title: "Heiwa — Virtual Library",
    desc: "Built a role-based library system with authentication, uploads, search, ratings, and separate dashboards for admins, authors, and readers.",
    tags: ["PHP", "MySQL", "HTML", "CSS"],
    link: null,
    linkLabel: "Team Project",
  },
];

export const EXPERIENCE = [
  {
    role: "Founding Organizer",
    org: "EcoFriends, an unofficial student community of BRAC University",
    period: "2025 — Present",
    desc: "A student-driven animal welfare initiative built on the belief that coexistence should be learned, practiced, and protected. We promote humane welfare through care, education, awareness, responsible population management, rescue support, adoption, and transparency, and aim to build records, trained volunteers, and accountable practices that outlast individual volunteers. Our motto: Compassion, Coexistence, Continuity.",
    tags: ["Leadership", "Animal Welfare"],
    link: "https://www.facebook.com/profile.php?id=61593475303280",
    linkLabel: "Page",
  },
  {
    role: "Active Member",
    org: "Cybersecurity Student Forum, Department of CSE, BRAC University",
    desc: "Promoted the forum to new students, helped arrange events and seminars, and supported the department's first ethical hacking bootcamp and CTF participation.",
    tags: ["Cybersecurity", "Events"],
  },
  {
    role: "Campus Animal Welfare Volunteer",
    org: "BRAC University",
    period: "2+ Years",
    desc: "Sustained feeding, monitoring, and rescue support for stray and injured animals on campus.",
    tags: ["Animal Welfare", "Community Care"],
  },
  {
    role: "Technical Volunteer",
    org: "Campus Animals' Record Platform",
    period: "Ongoing",
    desc: "Building responsive React.js frontend components and integrating them with backend services in a multi-person team.",
    tags: ["React.js", "Team Collaboration"],
    link: "https://bracu-ecofriends.vercel.app",
    linkLabel: "View Live",
  },
];

export const CERTS = [
  { name: "Best Oral Presentation Award, CASH 5.0 2026", issuer: "EUDOXIA RESEARCH UNIVERSITY, USA", date: "27 to 28 November 2026" },
  { name: "Aspire Leaders Program", issuer: "ASPIRE INSTITUTE", date: "December 2026 · 40 hours: critical thinking, communication and social impact leadership" },
  { name: "CCNA: Introduction to Networks", issuer: "CISCO", date: "2025" },
  { name: "CCNA: Switching, Routing, and Wireless Essentials", issuer: "CISCO", date: "2025" },
  { name: "CCNA: Enterprise Networking, Security, and Automation", issuer: "CISCO", date: "2026" },
  { name: "Ethical Hacking Bootcamp", issuer: "IN PROGRESS", date: "" },
  { name: "TryHackMe Hands-on Labs", issuer: "ONGOING", date: "" },
];

export const LANGUAGES = [
  { name: "Bengali", level: "Native" },
  { name: "English", level: "Fluent; English-medium degree; Duolingo" },
  { name: "Mandarin", level: "Beginner, learning" },
];

export const CONTACT_LINKS = [
  { label: "EMAIL", value: "zarin.tasnim.raisa1@gmail.com", href: "mailto:zarin.tasnim.raisa1@gmail.com" },
  { label: "EMAIL", value: "za.rin.tasnim.rai.saa@gmail.com", href: "mailto:za.rin.tasnim.rai.saa@gmail.com" },
  { label: "SCHOLAR", value: "Google Scholar", href: "https://scholar.google.com/citations?user=7qIH8rAAAAAJ&hl=en" },
  { label: "LINKEDIN", value: "linkedin.com/in/zarin-tasnim-raisa-032998292", href: "https://linkedin.com/in/zarin-tasnim-raisa-032998292" },
  { label: "GITHUB", value: "github.com/ZarinTasnimRaisa", href: "https://github.com/ZarinTasnimRaisa" },
  { label: "WECHAT", value: "zarin_tasnim_raisa" },
  { label: "PHONE", value: "+880 1600-334296", href: "tel:+8801600334296" },
];

export const NAV_LINKS = ["about", "education", "publications", "research", "projects", "skills", "experience", "awards", "contact"];
