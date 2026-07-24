// All portfolio content lives here.
// Update your info by editing these values — no need to touch any component.

export const PROFILE = {
  name: { first: "Zarin Tasnim", last: "Raisa" },
  tag: "CSE Student — Full-Stack Developer — Open to Work",
  title: "Full-Stack Developer, CSE Student with a Security Focus",
  desc: "Final-year CSE student at BRAC University, building full-stack products end to end and researching hardware-rooted trust for federated learning systems as part of my undergraduate thesis. CCNA certified across three modules.",
  status: [
    { label: "Open to work", dot: true },
    { label: "Dhaka, Bangladesh" },
    { label: "CSE, BRAC University" },
    { label: "CCNA — 3 Modules" },
  ],
};

export const ABOUT = {
  paragraphs: [
    "I'm Zarin Tasnim Raisa, a final-year Computer Science & Engineering student at BRAC University. My thesis, DLTF, designs a hardware-rooted trust framework for federated learning, using TPM device attestation and a Bayesian reputation engine to decide how much a device's updates should be trusted.",
    "With three modules of Cisco CCNA completed, I have solid foundations in routing, switching, VLANs, and network security architecture, and I pair that with full-stack development across React, Node, and Express on real, deployed products.",
    "Outside of code, I've spent two years volunteering in campus animal welfare, and I'm now leading the proposal for BRACU EcoFriends, a structured animal-welfare program to run under BRAC University's Civic Engagement Cell in collaboration with PAW Foundation, Bangladesh, currently under faculty review.",
  ],
  highlights: [
    { tag: "THESIS", title: "TPM-Backed Trust for Federated Learning", sub: "Bayesian Beta reputation engine, HMAC-signed audit chain" },
    { tag: "CERTIFICATION", title: "Cisco CCNA — 3 Modules", sub: "Networking, routing & switching, enterprise security" },
    { tag: "SHIPPED", title: "Full-Stack Products in Production", sub: "PothChola, Learnify, Heiwa — MERN stack, deployed" },
    { tag: "COMMUNITY", title: "2+ Years Animal Welfare Volunteering", sub: "Now proposing BRACU EcoFriends for official university adoption" },
  ],
};

export const SKILLS = [
  { category: "Languages", items: ["Python", "JavaScript", "C", "PHP"] },
  { category: "Frontend", items: ["React.js", "HTML5", "CSS3", "Leaflet", "Framer Motion", "Responsive Design"] },
  { category: "Backend & Data", items: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Nodemailer", "Multer"] },
  { category: "Networking (CCNA)", items: ["TCP/IP", "Routing & Switching", "VLAN", "OSPF", "ACL", "NAT", "DHCP", "DNS"] },
  { category: "Cybersecurity", items: ["Kali Linux", "Wireshark", "Nmap", "Burp Suite", "Metasploit", "OpenSSL"] },
  { category: "ML & Research", items: ["Federated Learning", "TPM Attestation", "OpenCV", "Jupyter Notebook"] },
];

export const PROJECTS = [
  {
    title: "DLTF — Decentralized Learning Trust Federation",
    desc: "Hardware-rooted, three-tier trust framework for federated learning. TPM-backed device identities determine aggregation weight, validated on real AMD fTPM hardware across a Tailscale-networked client federation.",
    tags: ["Python", "Federated Learning", "TPM", "Bayesian Stats"],
    link: null,
    linkLabel: "Undergraduate Thesis — In Progress",
  },
  {
    title: "PothChola — Travel Companion App",
    desc: "Deployed full-stack travel platform for Bangladesh with interactive route/safety-zone maps, hotel booking, and a Gemini-powered AI chatbot for real-time travel assistance.",
    tags: ["React", "Node.js", "MongoDB", "Leaflet", "Gemini API"],
    link: "https://poth-chola.vercel.app",
    linkLabel: "View Live",
  },
  {
    title: "Project X — Student Service Platform",
    desc: "Campus management platform integrating parking reservation, bus transport, clash-aware course routine generation, cafeteria ordering, and a student discussion forum.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/ZarinTasnimRaisa/ProjectX",
    linkLabel: "View Code",
  },
  {
    title: "Learnify — Student Service Platform",
    desc: "MERN-stack campus service platform covering parking, bus ticketing, course scheduling, cafeteria ordering, and community engagement.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    link: null,
    linkLabel: "Team Project",
  },
  {
    title: "ASL Recognition",
    desc: "Machine learning model recognizing American Sign Language gestures from image input, improved through iterative feature engineering.",
    tags: ["Python", "OpenCV", "Jupyter"],
    link: null,
    linkLabel: "ML Project",
  },
  {
    title: "Heiwa — Virtual Library",
    desc: "Role-based virtual library management system with authentication, book uploads, search, ratings, and dashboards for admins, authors, and readers.",
    tags: ["PHP", "MySQL", "HTML", "CSS"],
    link: null,
    linkLabel: "Team Project",
  },
];

export const EXPERIENCE = [
  {
    role: "Campus Animal Welfare Volunteer",
    org: "BRAC University",
    period: "2+ Years",
    desc: "Sustained feeding, monitoring, and care for stray and injured campus animals over two years, extending informal advocacy for dogs, cats, birds, and urban wildlife into organized, sustained action.",
    tags: ["Animal Welfare", "Community Care"],
  },
  {
    role: "Founding Organizer (proposal stage)",
    org: "BRACU EcoFriends",
    period: "2024 — Present",
    desc: "Initiated and am driving the proposal for a student-run animal welfare program under BRAC University's Civic Engagement Cell, in collaboration with PAW Foundation, Bangladesh. Authored the founding policy document with a faculty supervisor, defining an institution-neutral three-phase framework: Foundation, Growth, Legacy, currently under faculty and university review.",
    tags: ["Proposal Writing", "Governance Design", "CNVR Strategy"],
  },
  {
    role: "Technical Volunteer",
    org: "Funding & Donation Platform",
    period: "Ongoing",
    desc: "Contributing frontend development for an accessible donation platform, building responsive, reusable UI components integrated with backend services in a multi-person team.",
    tags: ["React.js", "UI Components", "Team Collaboration"],
  },
];

export const CERTS = [
  { name: "CCNA: Introduction to Networks", issuer: "CISCO", date: "2025" },
  { name: "CCNA: Switching, Routing & Wireless Essentials", issuer: "CISCO", date: "2025" },
  { name: "CCNA: Enterprise Networking, Security & Automation", issuer: "CISCO", date: "2026" },
  { name: "Ethical Hacking Bootcamp", issuer: "IN PROGRESS", date: "2026" },
];

export const CONTACT_LINKS = [
  { label: "EMAIL", value: "zarin.tasnim.raisa1@gmail.com", href: "mailto:zarin.tasnim.raisa1@gmail.com" },
  { label: "GITHUB", value: "github.com/ZarinTasnimRaisa", href: "https://github.com/ZarinTasnimRaisa" },
  { label: "PHONE", value: "+880 1600-334296", href: "tel:+8801600334296" },
];

export const NAV_LINKS = ["about", "skills", "projects", "experience", "certificates", "contact"];