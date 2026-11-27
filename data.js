/* Portfolio content. Edit here to add a project or certificate. */

window.PROJECTS = [
  {
    id: "honeybot",
    kinds: ["defensive"],
    label: "Defensive research",
    status: "Graduation project, in progress",
    title: "HoneyBot",
    subtitle: "AI-driven adaptive honeypot",
    summary: "A honeypot that keeps intruders engaged so defenders can learn from them, with LLM-generated responses and real-time ML profiling.",
    details: [
      "A locally hosted LLM generates believable responses, so sessions last longer and reveal more.",
      "A machine-learning engine profiles each session in real time and maps behaviour to MITRE ATT&CK.",
      "Four-layer design: decoy services, session capture, parallel LLM and ML engines, and a SOC dashboard that estimates attacker skill level.",
      "Prototype intent classifier reaching 0.99 F1-macro across four classes: reconnaissance, persistence, exfiltration and benign.",
      "Grounded in a review of 10+ papers, including HoneyLLM, T-Pot and ShellBox."
    ],
    metric: { value: "0.99", label: "F1-macro" },
    stack: ["Python", "Local LLM", "Machine learning", "MITRE ATT&CK"],
    featured: true
  },
  {
    id: "soc",
    kinds: ["defensive"],
    label: "Defensive",
    title: "Risk-Driven SOC Lab",
    subtitle: "Detection-to-response pipeline",
    summary: "A full SOC proof of concept, from a NIST CSF risk register to detection rules and end-to-end incident handling.",
    details: [
      "Phase 1: a NIST CSF-mapped risk register with five scored business risks.",
      "Correlated endpoint, network, vulnerability and threat-intelligence data in a three-node Elasticsearch cluster.",
      "Wrote three EQL/KQL detection rules mapped to MITRE ATT&CK (T1003.001, T1486, T1059.001), which raised 128 alerts during a simulated incident.",
      "Handled a simulated ransomware incident end to end with host isolation, Wazuh Active Response and TheHive case management."
    ],
    metric: { value: "128", label: "alerts detected" },
    stack: ["Elasticsearch", "Kibana", "Wazuh", "TheHive", "Zeek", "OpenVAS"],
    featured: true
  },
  {
    id: "vaultshop",
    kinds: ["appsec"],
    label: "Application security",
    title: "VaultShop",
    subtitle: "Secure e-commerce platform",
    summary: "A full-stack shop built security-first and threat-modelled with STRIDE, with every finding mitigated in code.",
    details: [
      "STRIDE threat model found five threats, two of them high risk: NoSQL injection and broken object-level authorization (BOLA).",
      "JWT sessions in httpOnly cookies, bcrypt password hashing and role-based access control.",
      "Server-side validation with express-validator, HTML sanitisation, CSRF tokens, rate limiting and Helmet security headers.",
      "Ownership checks on every order and cart endpoint."
    ],
    metric: { value: "5", label: "threats modelled" },
    stack: ["Node.js", "Express", "MongoDB", "STRIDE"],
    link: "https://github.com/AEY7544/VaultShop-"
  },
  {
    id: "revshell",
    kinds: ["offensive"],
    label: "Offensive tooling",
    title: "Python Reverse Shell",
    subtitle: "Client-server shell from scratch",
    summary: "A reverse shell written from scratch with Python sockets to understand how this common post-exploitation technique works.",
    details: [
      "Client-server design built directly on Python sockets.",
      "Written to learn the technique from the inside, which makes it easier to recognise and detect.",
      "For authorized lab use only."
    ],
    stack: ["Python", "Sockets"],
    link: "https://github.com/AEY7544/Python-Reverse-Shell"
  },
  {
    id: "smarthome",
    kinds: ["offensive", "defensive"],
    label: "Network security",
    title: "Smart Home Network",
    subtitle: "IoT assessment and hardening",
    summary: "Assessed a simulated IoT network for weaknesses, then redesigned it to close them.",
    details: [
      "Built a smart home network in Cisco Packet Tracer with MQTT-connected devices.",
      "Tested it for weaknesses, then applied fixes and re-checked the design."
    ],
    stack: ["Cisco Packet Tracer", "MQTT", "IoT"]
  },
  {
    id: "qr",
    kinds: ["crypto"],
    label: "Cryptography",
    title: "QR Secret Messages",
    subtitle: "Encrypted messages in QR codes",
    summary: "A desktop app that encrypts a message with AES-GCM under a password and turns it into a QR code, then decrypts it back from the image.",
    details: [
      "AES-GCM authenticated encryption with a password-derived key.",
      "Encrypt from typed text or a .txt file; save the QR as PNG or the payload as .bin.",
      "Decrypt by scanning a QR image, with clear errors for wrong passwords or corrupted data.",
      "Tkinter interface with separate encrypt and decrypt tabs."
    ],
    stack: ["Python", "Tkinter", "PyCryptodome"],
    link: "https://github.com/AEY7544/QR-Secret-Messages-Encoder-Decoder"
  },
  {
    id: "cloud",
    kinds: ["cloud"],
    label: "Cloud security",
    status: "Team project",
    title: "Cloud AI Learning Platform",
    subtitle: "Secured microservices on AWS",
    summary: "Five AI microservices (speech, chat, document reader, quizzes) deployed on AWS with security built into every layer.",
    details: [
      "IAM least privilege, VPC isolation and KMS encryption across EC2, S3, RDS and Lambda.",
      "API gateway secured with JWT authentication, rate limiting and a WAF.",
      "Event-driven communication over Apache Kafka; every service containerised with Docker.",
      "CI/CD pipeline with blue-green deployment and automated rollback."
    ],
    metric: { value: "5", label: "microservices" },
    stack: ["AWS", "Docker", "Kafka"]
  }
];

window.FEATURED_CERTS = [
  { code: "eJPT", name: "eLearnSecurity Junior Penetration Tester", issuer: "INE Security", date: "2026", state: "earned" },
  { code: "eCPPT", name: "eLearnSecurity Certified Professional Penetration Tester", issuer: "INE Security", date: "In progress", state: "progress" },
  { code: "AWS", name: "AWS Academy Graduate, Cloud Foundations", issuer: "Amazon Web Services", date: "Dec 2025", state: "earned" }
];

const V = "https://www.coursera.org/account/accomplishments/verify/";
window.CERTS = [
  { group: "security", name: "Cyber Security: Incident Response, Theory to Practice", issuer: "Macquarie University", date: "May 2026", id: "ZZL084GLAWMJ" },
  { group: "security", name: "Digital Forensics Essentials (DFE)", issuer: "EC-Council", date: "May 2026", id: "JAFWCPWYY6B7" },
  { group: "security", name: "Principles of Secure Coding", issuer: "UC Davis", date: "May 2026", id: "LNCZ80NNFA66" },
  { group: "security", name: "Cyber Security GRC Part 2: Risk Management and Compliance", issuer: "Macquarie University", date: "Apr 2026", id: "0PJEVMOOUXH8" },
  { group: "security", name: "Cyber Security GRC Part 1: Governance", issuer: "Macquarie University", date: "Mar 2026", id: "10XFYX1WQFCT" },
  { group: "security", name: "Ethical Hacking Essentials (EHE)", issuer: "EC-Council", date: "Dec 2025", id: "M8727D8OOCXQ" },
  { group: "security", name: "Advanced Exploitation and Scripting Techniques", issuer: "Packt", date: "Aug 2025", id: "UYZFIRFMS4M4" },
  { group: "security", name: "Network Security", issuer: "Cisco", date: "May 2025", id: "EQBG2HEYGJUA" },
  { group: "security", name: "Computer Networks and Network Security", issuer: "IBM", date: "Apr 2025", id: "Y8KN3YW9TUJ3" },

  { group: "engineering", name: "Data Mining Pipeline", issuer: "University of Colorado Boulder", date: "May 2026", id: "KJB3HSVCLZNB" },
  { group: "engineering", name: "The Arduino Platform and C Programming", issuer: "UC Irvine", date: "May 2025", id: "ZMTY0AA7352C" },
  { group: "engineering", name: "Introduction to the Internet of Things and Embedded Systems", issuer: "UC Irvine", date: "May 2025", id: "QKG9EHGI0FZD" },
  { group: "engineering", name: "Algorithmic Toolbox", issuer: "UC San Diego", date: "Apr 2025", id: "IQ9XPM485IHN" },
  { group: "engineering", name: "Algorithms on Graphs", issuer: "UC San Diego", date: "Apr 2025", id: "18V8BB9TFETR" },
  { group: "engineering", name: "Create Your First Automation Script Using Selenium and Java", issuer: "Coursera", date: "Dec 2024", id: "OFD4AQP3AK30" },
  { group: "engineering", name: "Engineering Practices for Building Quality Software", issuer: "University of Minnesota", date: "Dec 2024", id: "KBPZBT385584" },
  { group: "engineering", name: "Introduction to Agile Development and Scrum", issuer: "IBM", date: "Dec 2024", id: "29E82B42R55G" },
  { group: "engineering", name: "Unix System Basics", issuer: "Codio", date: "Dec 2024", id: "AP3JSOZIOUOF" },
  { group: "engineering", name: "Databases and SQL for Data Science with Python", issuer: "IBM", date: "May 2024", id: "W9H3YMSWPRWG" },
  { group: "engineering", name: "Ordered Data Structures", issuer: "University of Illinois Urbana-Champaign", date: "Nov 2023", id: "LU2GPBME8EMR" },

  { group: "foundations", name: "Introduction to Relational Databases (RDBMS)", issuer: "IBM", date: "May 2024", id: "58WTAAQ9Z3YB" },
  { group: "foundations", name: "Introduction to Databases", issuer: "Meta", date: "May 2024", id: "Z3VFV7ETL5GX" },
  { group: "foundations", name: "Relational Database Systems", issuer: "UNAM", date: "May 2024", id: "PKZQGFRLQQ9C" },
  { group: "foundations", name: "Machine Learning for All", issuer: "University of London", date: "May 2024", id: "MUHVWGKWPL4Z" },
  { group: "foundations", name: "Linear Circuits 2: AC Analysis", issuer: "Georgia Tech", date: "Dec 2023", id: "J7UTVQGVDUN6" },
  { group: "foundations", name: "Linear Circuits 1: DC Analysis", issuer: "Georgia Tech", date: "Dec 2023", id: "NG5J8ETACDF2" },
  { group: "foundations", name: "AI Foundations: How Artificial Intelligence Works", issuer: "IBM", date: "Nov 2023", id: "WKV8LXTZZ3SX" },
  { group: "foundations", name: "Inferential Statistics", issuer: "Duke University", date: "Nov 2023", id: "6984JMFNYNHK" },
  { group: "foundations", name: "Practical Python for AI Coding 1", issuer: "KAIST", date: "Oct 2023", id: "D72GJUEW8F5E" },
  { group: "foundations", name: "Create a Supermarket App Using Java OOP", issuer: "Coursera", date: "May 2023", id: "V78W9UGEWY5Q" },
  { group: "foundations", name: "Introduction to Object-Oriented Programming with Java", issuer: "LearnQuest", date: "Apr 2023", id: "5UW38DJ7VJNT" },
  { group: "foundations", name: "Learn Java with No Prior Programming Experience", issuer: "Coursera", date: "Dec 2022", id: "KFTVNRMWV2ZZ" }
].map(c => ({ ...c, url: V + c.id }));
