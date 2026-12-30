/**
 * Central profile & site configuration for Ritesh Kumar.
 * Populated from resume — phone number is intentionally omitted per build plan.
 */
export const profile = {
  name: "Ritesh Kumar",
  brandMark: "Ritesh.dev",
  role: "Software Engineer",
  eyebrow: "Hi, my name is Ritesh Kumar",
  heroHeadlineStart: "Building backends &",
  heroHeadlineHighlight: "AI features",
  heroSummary:
    "Software Engineer specializing in Java (Spring Boot), Python (FastAPI), and applied Agentic AI — building fault-tolerant microservices, ML pipelines, and real-time voice/data systems.",

  // Verified contact & profile links (phone number intentionally excluded)
  email: "riteshnkumar261@gmail.com",
  githubHandle: "Rite9717",
  githubUrl: "https://github.com/Rite9717",
  linkedinHandle: "Rite9717",
  linkedinUrl: "https://www.linkedin.com/in/Rite9717",

  // Resume PDF served from public/resume.pdf
  resumeUrl: "/resume.pdf",
  resumeFilename: "Ritesh-Kumar-Resume.pdf",

  // Formspree (e.g. "https://formspree.io/f/xxxxxxx") or Web3Forms endpoint.
  // When null, the contact form validates input and opens a prefilled mailto: handoff.
  contactFormEndpoint: null,

  about: {
    heading: "A little about me",
    paragraphs: [
      "Software Engineer specializing in Java (Spring Boot), Python (FastAPI), and applied Agentic AI—building fault-tolerant microservices, ML pipelines, and real-time voice and data systems.",
      "I like work grounded in real data and operational reliability: ranking tomato markets across 37,510+ AGMARKNET records with live Open-Meteo weather, running Kafka/Redis real-time chat and internal mail with JWT/RBAC, and building approval-gated AWS remediation behind isolated Spring Boot microservices.",
    ],
    experience: [
      {
        title: "Software Trainee (JAVA)",
        organization: "DUCAT",
        location: "Noida, India",
        period: "Jul 2024 – Aug 2024",
        highlights: [
          "Engineered 3+ Spring Boot microservices with RESTful APIs and Spring Security authentication/authorization.",
          "Integrated JPA with Hibernate to streamline persistence, cutting database query response times by 15% under high-volume loads.",
        ],
      },
    ],
    education: {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Maharaja Surajmal Institute of Technology (GGSIPU)",
      period: "Nov 2022 – May 2026",
      gpa: "GPA: 8.2",
      note: "Coursework and project focus across backend engineering, databases, cloud infrastructure, and applied AI systems.",
    },
  },

  // Grouped skill lists from resume — intentionally no percentage bars.
  skillGroups: [
    {
      title: "Languages & DB",
      accent: "lime",
      items: ["Java", "Python", "SQL (MySQL)"],
    },
    {
      title: "Backend & Web",
      accent: "lilac",
      items: [
        "Spring Boot",
        "FastAPI",
        "Hibernate",
        "React",
        "REST APIs",
        "Microservices",
      ],
    },
    {
      title: "AI / ML & GenAI",
      accent: "mint",
      items: [
        "Scikit-learn",
        "LLM API Integration",
        "Prompt Engineering",
        "AI Agents",
        "Voice AI (WebRTC)",
        "Anomaly Analysis",
      ],
    },
    {
      title: "Cloud, DevOps & Automation",
      accent: "cream",
      items: [
        "AWS (EC2, S3, IAM)",
        "Docker",
        "Kubernetes",
        "Kafka",
        "Redis",
        "Prometheus",
        "Grafana",
        "n8n",
      ],
    },
    {
      title: "Tools",
      accent: "lime-soft",
      items: ["Git", "GitHub", "Postman", "JUnit", "Pytest", "IntelliJ IDEA"],
    },
  ],

  achievements: [
    {
      primary: true,
      result: "1st Position · 2024",
      title: "Delhi Police Hackathon’ 2024",
      summary:
        "Awarded a Certificate of Commendation organized by Cyber Police Station, West District, Delhi.",
    },
    {
      primary: false,
      result: "Hackathon Prototype",
      title: "FasalMitra AI",
      summary:
        "Built a multilingual voice + ML decision platform serving real AGMARKNET & Open-Meteo data.",
    },
  ],
};
