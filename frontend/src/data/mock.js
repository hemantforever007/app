// Mock data for Hemant's portfolio
export const portfolioData = {
  personal: {
    name: "Hemant Kumar Kaushik",
    title: "Principal Engineer",
    tagline: "Building & Scaling Distributed Systems at Production Scale",
    email: "hemantforever007@gmail.com",
    phone: "+91-9971620840",
    linkedin: "linkedin.com/in/hkk840",
    location: "Gurugram, India",
    availability: "Open to India & Remote, Willing to Relocate"
  },
  
  summary: "Principal Engineer with 12+ years building and scaling distributed backend platforms — from architecture and system design to performance engineering, observability, and team leadership. Proven at production scale across global product companies (SEEK, Wood Mackenzie, OLX), with hands-on delivery at 30–40M+ requests/day. Reduced service latency by 45%, contributing directly to ~25% sales uplift. Active experience integrating LLM workflows into backend orchestration pipelines.",
  
  about: {
    intro: "I'm a Principal Engineer with over 12 years of experience building and scaling distributed backend platforms that handle millions of requests daily. My expertise spans system architecture, performance engineering, observability, and team leadership.",
    passion: "I'm passionate about solving complex technical challenges at scale, mentoring engineering teams, and staying at the forefront of emerging technologies. Recently, I've been integrating LLM workflows into production systems, combining traditional backend excellence with cutting-edge AI capabilities.",
    seeking: "Currently seeking Staff Engineer or Principal Engineer roles where technical depth and delivery ownership both matter."
  },
  
  skills: {
    languages: [
      { name: "Node.js", category: "Languages & Runtime" },
      { name: "TypeScript", category: "Languages & Runtime" },
      { name: "Python", category: "Languages & Runtime" }
    ],
    backend: [
      { name: "REST APIs", category: "Backend & APIs" },
      { name: "Microservices", category: "Backend & APIs" },
      { name: "Event-Driven Architecture", category: "Backend & APIs" },
      { name: "gRPC", category: "Backend & APIs" }
    ],
    databases: [
      { name: "PostgreSQL", category: "Databases" },
      { name: "MySQL", category: "Databases" },
      { name: "MongoDB", category: "Databases" },
      { name: "Redis", category: "Databases" },
      { name: "DynamoDB", category: "Databases" }
    ],
    cloud: [
      { name: "AWS Lambda", category: "Cloud & Infrastructure" },
      { name: "SQS", category: "Cloud & Infrastructure" },
      { name: "API Gateway", category: "Cloud & Infrastructure" },
      { name: "CloudFormation", category: "Cloud & Infrastructure" },
      { name: "Docker", category: "Cloud & Infrastructure" },
      { name: "CI/CD", category: "Cloud & Infrastructure" }
    ],
    observability: [
      { name: "Datadog", category: "Observability" },
      { name: "OpenTelemetry", category: "Observability" },
      { name: "Splunk", category: "Observability" }
    ],
    ai: [
      { name: "LLM Integration", category: "AI & Emerging Tech" },
      { name: "AI-Assisted Workflows", category: "AI & Emerging Tech" }
    ],
    leadership: [
      { name: "Team Leadership", category: "Leadership" },
      { name: "Mentoring", category: "Leadership" },
      { name: "Architecture Reviews", category: "Leadership" },
      { name: "Cross-functional Delivery", category: "Leadership" }
    ]
  },
  
  experience: [
    {
      id: 1,
      company: "SEEK",
      position: "Senior Software Engineer",
      duration: "Sep 2025 - Present",
      location: "Remote - Gurugram, India",
      type: "Principal-level contractor",
      highlights: [
        "Led Splunk-to-Datadog migration with OpenTelemetry instrumentation, improving log query speed",
        "Spearheaded AI copilot feature for recruiters via automated email workflows on AWS Lambda, SQS, PostgreSQL, DynamoDB",
        "Redesigning internal logging library with buffering layer to reduce Datadog ingestion costs",
        "Refactored runtime validation migrating to Zod, improving type safety"
      ]
    },
    {
      id: 2,
      company: "Wood Mackenzie",
      position: "Principal Engineer",
      duration: "Jan 2024 – Dec 2024",
      location: "Gurugram, India",
      type: "Global energy analytics SaaS",
      highlights: [
        "Owned 5–6 microservices powering platform at 8,000–9,000 API calls/minute",
        "Led data ingestion, analysis, and orchestration across 2 teams (6 engineers + 3 data scientists)",
        "Drove modular refactoring enabling CI/CD deployments every 1–2 days",
        "Reviewed 50+ pull requests monthly, enforcing architecture standards",
        "Mentored 6 engineers through structured 1:1s and architecture coaching"
      ]
    },
    {
      id: 3,
      company: "OLX Group",
      position: "Software Engineer III / Technical Lead",
      duration: "Mar 2021 - Jan 2024",
      location: "Gurugram, India",
      type: "Consumer classifieds platform",
      highlights: [
        "Led backend systems handling 30-40M requests per day",
        "Reduced service latency by ~45% through systematic bottleneck analysis",
        "Contributed directly to ~25% increase in sales performance",
        "Mentored engineers on system design, clean coding, and career growth",
        "Established foundational services for greenfield product areas"
      ]
    },
    {
      id: 4,
      company: "Nagarro",
      position: "Technical Lead",
      duration: "Jul 2019 - Mar 2021",
      location: "Gurugram, India",
      type: "",
      highlights: [
        "Led engineering teams delivering Node.js products",
        "Improved application performance by ~20%",
        "Mentored team members and led code modernisation"
      ]
    },
    {
      id: 5,
      company: "Netsurion Technologies",
      position: "Senior Software Engineer",
      duration: "May 2018 - Jul 2019",
      location: "Bengaluru, India",
      type: "Enterprise SD-WAN solutions",
      highlights: [
        "Built scalable Node.js and Angular modules",
        "Deployed across 200+ client sites in 15+ major releases"
      ]
    }
  ],
  
  projects: [
    {
      id: 1,
      title: "AI Copilot for Recruiters",
      company: "SEEK",
      description: "End-to-end AI-powered feature that surfaces high-fit candidates to recruiters via automated email workflows",
      technologies: ["AWS Lambda", "SQS", "PostgreSQL", "DynamoDB", "CloudFormation", "LLM Integration"],
      impact: "Automated candidate matching, reducing manual screening time and improving recruiter efficiency",
      category: "AI/ML"
    },
    {
      id: 2,
      title: "Massive Scale Backend Optimization",
      company: "OLX Group",
      description: "Led performance engineering initiative for backend systems handling 30-40M requests daily",
      technologies: ["Node.js", "Microservices", "Performance Engineering", "System Architecture"],
      impact: "45% latency reduction contributing to ~25% sales uplift",
      category: "Performance"
    },
    {
      id: 3,
      title: "Observability Platform Migration",
      company: "SEEK",
      description: "Migrated observability stack from Splunk to Datadog with OpenTelemetry instrumentation",
      technologies: ["Datadog", "OpenTelemetry", "Splunk", "Infrastructure"],
      impact: "Improved log query speed and reduced mean-time-to-diagnose across critical services",
      category: "Infrastructure"
    },
    {
      id: 4,
      title: "Cost Optimization Initiative",
      company: "SEEK",
      description: "Redesigned internal logging library with buffering layer to batch log writes",
      technologies: ["Node.js", "Datadog", "System Design"],
      impact: "Reduced Datadog ingestion volume, cutting observability infrastructure costs at scale",
      category: "Optimization"
    },
    {
      id: 5,
      title: "High-Throughput Analytics Platform",
      company: "Wood Mackenzie",
      description: "Owned end-to-end technical direction for microservices powering global energy analytics",
      technologies: ["Microservices", "PostgreSQL", "AWS", "Data Pipeline"],
      impact: "Operating at 8,000–9,000 API calls per minute serving enterprise clients worldwide",
      category: "Architecture"
    }
  ],
  
  impactHighlights: [
    {
      metric: "30-40M+",
      description: "Requests/day scaled at OLX"
    },
    {
      metric: "45%",
      description: "Latency reduction → 25% sales uplift"
    },
    {
      metric: "6-9",
      description: "Engineers led across teams"
    },
    {
      metric: "8K-9K",
      description: "API calls/min at Wood Mackenzie"
    }
  ],
  
  education: {
    degree: "Bachelor of Technology",
    field: "Computer Science & Engineering",
    institution: "GITM, Gurugram",
    year: "2008 – 2012"
  },
  
  resumePdfUrl: "https://customer-assets.emergentagent.com/job_61572969-82ea-47df-be99-e5dd8a244eda/artifacts/trg1mlui_Hemant%20Kaushik%20Resume.pdf",
  
  testimonials: [
    {
      id: 1,
      name: "Bharat Meda",
      title: "Architecting AI-Native Platforms & Agentic Workflows",
      company: "UpKeep",
      relationship: "Managed Hemant directly",
      date: "July 2025",
      text: "Over the past year, I have had the privilege of collaborating closely with Hemant (HK) at UpKeep. During this time, he has made a significant contribution to multiple scrum teams, including Preventive Maintenance and the core platform. His impact has been evident in areas such as search improvements and overall platform stability. HK possesses an infectious energy that enlivens the team, constantly generating thoughtful ideas and creative problem-solving approaches.",
      featured: true
    },
    {
      id: 2,
      name: "Randy Wressell",
      title: "Principal Software Engineer",
      company: "UpKeep",
      relationship: "Senior colleague",
      date: "July 2025",
      text: "I had the pleasure of working with Hemant for several years, and he's one of those rare engineers who brings both deep technical expertise and a calm, collaborative energy to everything he does. Hemant has a knack for solving tough problems without making them feel overwhelming. Whether it was debugging a tricky issue in production, designing a new system from scratch, or helping teammates work through challenges, he always approached the work with thoughtfulness and a steady hand.",
      featured: true
    },
    {
      id: 3,
      name: "Marcelo Adamatti",
      title: "Staff Software Engineer | Tech Lead | IT Architect",
      company: "UpKeep",
      relationship: "Team member",
      date: "June 2025",
      text: "It was a pleasure working with HK on various challenging bugs, where he consistently showcased his skills as an exceptional software engineer. Beyond his technical prowess, HK stands out as a natural leader within our team, fostering collaboration and inspiring others through his proactive approach. His passion for AI is truly remarkable—he actively studies the latest advancements and shares his knowledge, enriching our team's perspective.",
      featured: true
    },
    {
      id: 4,
      name: "nikhil dhiman",
      title: "Engineering Leader | OLXAUTOS",
      company: "OLX",
      relationship: "Managed Hemant directly",
      date: "November 2024",
      text: "I had the pleasure of managing Hemant during his time as a Senior Engineer (SE3) at OLX, and I was consistently impressed with his technical expertise, leadership skills, and proactive attitude. Hemant demonstrated exceptional problem-solving abilities and consistently delivered high-quality solutions to complex challenges. What sets Hemant apart is his ability to not only contribute individually but also mentor and guide his team effectively.",
      featured: false
    },
    {
      id: 5,
      name: "Kapil Gupta",
      title: "Engineering Leadership | Building GenAI products",
      company: "Previous Company",
      relationship: "Managed Hemant directly",
      date: "April 2019",
      text: "Great team player and a passionate individual – qualities that describe Hemant. He is always ready to walk the extra mile in order to get the job done. He is very strong on technical side and equally good with his leadership skills. It was great working with him.",
      featured: false
    },
    {
      id: 6,
      name: "Rajeev Kumar",
      title: "Technology Lead | Drupal | Web Developer",
      company: "Previous Company",
      relationship: "Senior colleague",
      date: "November 2018",
      text: "Hemant Kaushik is wonderful to work with, and has tremendous interest in technologies. He works towards giving his maximal. He is an energetic and broad-minded Developer! Dedicated and goal oriented strategist that cannot be overestimated. He definitely shines in a hectic environment.",
      featured: false
    }
  ]
};
