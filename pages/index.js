import Head from "next/head";
import WaveCanvas from "../components/WaveCanvas";

const summaryParagraphs = [
  "Senior Applied AI Architect with deep expertise in designing and deploying production-grade Generative AI and Agentic Systems.",
  "Proven track record of architecting RAG pipelines, deploying 120+ GenAI applications, and driving $1M+ in operational savings through automation.",
  "Specialized in Model Context Protocol (MCP), multi-agent orchestration, and cloud infrastructure (AWS, GCP, Vercel). Experienced in transforming research methodologies into robust enterprise software, driving AI adoption from 47% to 97% in regulated environments.",
];

const areasOfExpertise = [
  "Generative AI & Agentic Systems",
  "RAG Pipelines",
  "Model Context Protocol (MCP)",
  "Multi-agent Orchestration",
  "Cloud (AWS, GCP, Vercel)",
  "Python (FastAPI)",
  "Next.js",
  "Salesforce Agentforce",
  "Vector Databases",
  "CI/CD & QA Engineering",
  "Agile Delivery",
  "Enterprise Architecture",
];

const experience = [
  {
    role: "AI Solutions Architect",
    company: "Assent",
    dates: "February 2025 - Present",
    bullets: [
      "Architected and deployed production-grade agentic workflows and live RAG pipelines. Utilized MCP servers to safely expose compliance data to LLMs, moving beyond prototypes to secure enterprise solutions.",
      "Achieved over $1M in savings and reclaimed 20,000+ man-hours annually by replacing manual repetitive tasks with autonomous AI agents.",
      "Drove internal AI adoption from 47% to 97%, implementing governance frameworks that allow non-technical teams to leverage AI tools safely.",
      "Managed the deployment of AI services across GCP and AWS, ensuring scalability and security for regulated compliance data.",
    ],
  },
  {
    role: "AI Solutions Architect",
    company: "Sesh | Ai Solutions",
    dates: "November 2021 - Present",
    bullets: [
      "Designed the architecture for over 120 GenAI applications across 30+ diverse clients, all currently in production stages.",
      "Built and shipped 90+ chatbots solving day-to-day business problems using Python, Vercel, and advanced prompt engineering techniques.",
      "Lead a 100+ member community focused on AI proficiency, teaching 'vibe coding' and LLM integration strategies. Delivered talks for Latinas in Tech and Somos Latinos in Tech Ottawa.",
    ],
  },
  {
    role: "Salesforce Consultant (Agentforce)",
    company: "Online Business Systems",
    dates: "June 2024 - November 2024",
    bullets: [
      "Configured AI assistants and Copilot experiences using Salesforce Agentforce, defining use cases, prompts, and actions for enterprise clients.",
    ],
  },
  {
    role: "Salesforce Manager & AI Lead",
    company: "Globalization Partners",
    dates: "November 2018 - November 2023",
    bullets: [
      "Led the development of 'GIA', an internal enterprise chatbot, and introduced GenAI-powered workflows for Jira ticket handling.",
      "Managed a 1,000-license Salesforce org, applying strong software engineering practices (CI/CD, code review) to automation and data modeling.",
      "Transitioned from manual administration to automated delivery, laying the groundwork for future AI-assisted development.",
    ],
  },
  {
    role: "Project Manager",
    company: "Amstar DMC",
    dates: "May 2016 - November 2018",
    bullets: [
      "Managed complex web and integration projects with budgets up to $700k, leading cross-functional teams of 18+ people to deliver critical digital infrastructure.",
    ],
  },
];

const education = {
  degree: "B.S. Systems Engineering (Ingenieria en Sistemas)",
  school: "Universidad Marista de MAcrida",
  years: "2004 - 2007",
};

const certifications = [
  "Salesforce Certified AI Associate (x3)",
  "Salesforce Certified Administrator (SCA)",
];

export default function Home() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <>
      <Head>
        <title>Alejandro De La Mora | AI Solutions Architect</title>
        <meta
          name="description"
          content="Profile for Alejandro De La Mora - AI Solutions Architect and Salesforce Developer specializing in Generative AI, Agentic Systems, RAG pipelines, and cloud deployments."
        />
      </Head>
      <main>
        <div className="page">
          <header className="hero">
            <WaveCanvas />
            <div className="hero-grid">
              <div className="identity">
                <h1>Alejandro De La Mora</h1>
                <div className="role">
                  <span>AI Solutions Architect</span>
                  <span>Salesforce Developer</span>
                </div>
                <div className="summary-card">
                  {summaryParagraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </div>
              <div className="contact-card">
                <h3>Contact</h3>
                <div className="contact-list">
                  <span>+1 437 243 3693</span>
                  <a href="mailto:alex@seshwithfriends.org">alex@seshwithfriends.org</a>
                  <a
                    href="https://www.linkedin.com/in/amorac/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="http://www.eloruga.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    eloruga.com
                  </a>
                  <a
                    href="https://github.com/Oruga420"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </header>

          <section className="section">
            <h2>Areas of Expertise</h2>
            <div className="pill-cloud">
              {areasOfExpertise.map((item) => (
                <span key={item} className="pill">
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section className="section">
            <h2>Professional Experience</h2>
            <div className="experience-list">
              {experience.map((job) => (
                <article key={`${job.company}-${job.role}`} className="experience-item">
                  <div className="experience-header">
                    <div>
                      <h3>{job.company}</h3>
                      <div className="experience-subtitle">{job.role}</div>
                    </div>
                    <div className="meta">{job.dates}</div>
                  </div>
                  <ul>
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="section">
            <h2>Education & Certifications</h2>
            <div className="two-col">
              <div className="card">
                <h3>Education</h3>
                <p>
                  <strong>{education.degree}</strong>
                </p>
                <p>{education.school}</p>
                <p>{education.years}</p>
              </div>
              <div className="card">
                <h3>Certifications</h3>
                <ul className="cert-list">
                  {certifications.map((cert) => (
                    <li key={cert}>{cert}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <div className="actions">
            <button type="button" className="primary-btn" onClick={handlePrint}>
              Download PDF (Print View)
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
