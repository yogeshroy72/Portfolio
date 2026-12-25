import { ContactForm } from "@/components/contact-form";
import { ArrowIcon, GithubIcon, LinkedinIcon, MailIcon } from "@/components/icons";

const skills = [
  ["Languages", "Python", "SQL", "Bash"],
  ["Data & ETL", "Pandas", "NumPy", "Scikit-learn", "ETL design"],
  ["Databases", "MySQL", "PostgreSQL", "Snowflake", "BigQuery"],
  ["Cloud", "AWS", "GCP", "Azure Fabric"],
  ["Pipeline", "Airflow", "dbt", "Docker"],
  ["Visualization", "Power BI", "Matplotlib"],
];

const projects = [
  {
    number: "01",
    title: "SQL Data Warehouse & Analytics",
    description:
      "A sales analytics warehouse with ETL, star-schema modeling, SQL scripts, and BI reporting.",
    stack: ["SQL Server", "ETL", "Star Schema", "Power BI"],
    accent: "cyan",
    href: "https://github.com/yogeshroy72/sql-data-warehouse-project",
  },
  {
    number: "02",
    title: "Patient Health Record Dashboard",
    description:
      "An AI/ML project for organizing and visualizing patient health records.",
    stack: ["Python", "AI/ML", "Data Visualization"],
    accent: "violet",
    href: "https://github.com/yogeshroy72/HCL-AIML-PROJECT",
  },
  {
    number: "03",
    title: "MAH AI/ML Project",
    description:
      "An AI/ML repository exploring machine-learning workflows and project implementation.",
    stack: ["Python", "Machine Learning", "AI"],
    accent: "lime",
    href: "https://github.com/yogeshroy72/MAH",
  },
  {
    number: "04",
    title: "Data Engineering Journey",
    description:
      "A six-month learning journey documenting hands-on data engineering concepts and exercises.",
    stack: ["Python", "Data Engineering", "Learning"],
    accent: "amber",
    href: "https://github.com/yogeshroy72/data-engineering-journey",
  },
  {
    number: "05",
    title: "Portfolio Website",
    description:
      "The responsive portfolio website showcasing my data engineering work, experience, and skills.",
    stack: ["Next.js", "React", "TypeScript", "CSS"],
    accent: "coral",
    href: "https://github.com/yogeshroy72/Portfolio",
  },
];

const experience = [
  {
    period: "Jan 2025 — Present",
    role: "Solution Architect",
    company: "FlexTecs",
    location: "Lalitpur, Nepal",
    points: [
      "Designing end-to-end technical solutions and scalable system architectures.",
      "Collaborating across development and operations to improve data-driven workflows.",
      "Producing architecture diagrams and technical proposals for prospective clients.",
    ],
  },
  {
    period: "Dec 2023 — Dec 2024",
    role: "Recovery Audit Analyst",
    company: "FlexTecs",
    location: "Lalitpur, Nepal",
    points: [
      "Audited financial records to uncover discrepancies, billing errors, and revenue leakage.",
      "Built SQL and Excel reconciliation reports that reduced manual review time.",
      "Presented recovery strategies and data findings to senior management.",
    ],
  },
  {
    period: "Apr 2023 — Nov 2023",
    role: "Operations Executive",
    company: "Innovate Investment Group",
    location: "Kathmandu, Nepal",
    points: [
      "Managed international logistics documentation and operational databases.",
      "Coordinated shipping partners and internal stakeholders to improve delivery timelines.",
    ],
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Yogesh Roy, home">
          YOGESHROY<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </div>
        <a className="nav-contact" href="#contact">
          Let&apos;s talk <ArrowIcon size={16} />
        </a>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow reveal">
            <span className="status-dot" /> Available for remote opportunities
          </p>
          <h1 className="reveal delay-1">
            Data systems,
            <br />
            <span>built with clarity.</span>
          </h1>
          <p className="hero-description reveal delay-2">
            I&apos;m Yogesh Roy — a Data Engineer and Solution Architect turning
            complex data into reliable pipelines, useful insights, and scalable
            systems.
          </p>
          <div className="hero-actions reveal delay-3">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowIcon />
            </a>
            <a className="text-link" href="mailto:yogeshroy2058@gmail.com">
              <MailIcon size={18} /> yogeshroy2058@gmail.com
            </a>
          </div>
        </div>

        <div className="hero-visual reveal delay-2" aria-label="Data pipeline visualization">
          <div className="visual-grid" />
          <div className="pipeline-card">
            <div className="pipeline-card-top">
              <span>LIVE PIPELINE</span>
              <span className="live-indicator"><i /> Operational</span>
            </div>
            <div className="pipeline-flow">
              <div className="flow-node">
                <span className="node-icon">API</span>
                <small>Source</small>
              </div>
              <div className="flow-line"><span /></div>
              <div className="flow-node featured">
                <span className="node-icon">ETL</span>
                <small>Transform</small>
              </div>
              <div className="flow-line"><span /></div>
              <div className="flow-node">
                <span className="node-icon">DB</span>
                <small>Warehouse</small>
              </div>
            </div>
            <div className="pipeline-stats">
              <div><strong>99.9%</strong><span>Reliability</span></div>
              <div><strong>Daily</strong><span>Refresh</span></div>
              <div><strong>Cloud</strong><span>Native</span></div>
            </div>
          </div>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
        </div>
      </section>

      <section className="ticker" aria-label="Core capabilities">
        <div>
          <span>Python</span><i>✦</i><span>SQL</span><i>✦</i><span>ETL Pipelines</span>
          <i>✦</i><span>Cloud Architecture</span><i>✦</i><span>Data Modeling</span>
          <i>✦</i><span>Analytics</span>
        </div>
      </section>

      <section className="section shell" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work / 2025</p>
            <h2>Projects built to<br />move data forward.</h2>
          </div>
          <p>
            Practical systems focused on automation, data quality, cloud
            infrastructure, and decision-ready analytics.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card ${project.accent}`} key={project.number}>
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <ArrowIcon />
                </a>
              </div>
              <div className="project-art">
                <span className="data-line line-a" />
                <span className="data-line line-b" />
                <span className="data-line line-c" />
                <span className="project-orb" />
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tags">
                {project.stack.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="skills-section" id="about">
        <div className="shell skills-layout">
          <div className="skills-intro">
            <p className="eyebrow">Technical toolkit</p>
            <h2>From raw data<br />to real impact.</h2>
            <p>
              My approach combines hands-on engineering with architectural
              thinking — building systems that are dependable, understandable,
              and designed for growth.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map(([category, ...items]) => (
              <div className="skill-group" key={category}>
                <span>{category}</span>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell" id="experience">
        <div className="section-heading experience-heading">
          <div>
            <p className="eyebrow">Where I&apos;ve worked</p>
            <h2>Experience at<br />the intersection.</h2>
          </div>
          <p>
            From audit and operations to solution architecture, my career has
            built a strong foundation in systems, data, and stakeholder
            communication.
          </p>
        </div>

        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-item" key={item.role}>
              <div className="experience-period">{item.period}</div>
              <div className="experience-main">
                <h3>{item.role}</h3>
                <p className="company">{item.company} · {item.location}</p>
                <ul>
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="education-strip">
          <div>
            <span>Education</span>
            <strong>Bachelor of Computer Applications</strong>
          </div>
          <div>
            <span>Nesfield International College</span>
            <strong>Mar 2020 — Nov 2025</strong>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="shell contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">Start a conversation</p>
            <h2>Have a challenge?<br /><span>Let&apos;s solve it.</span></h2>
            <p>
              Open to remote data engineering roles, architecture projects,
              and international relocation opportunities.
            </p>
            <div className="contact-links">
              <a href="mailto:yogeshroy2058@gmail.com"><MailIcon /> Email me</a>
              <a href="https://linkedin.com/in/yogesh-roy-7b123121a" target="_blank" rel="noreferrer">
                <LinkedinIcon /> LinkedIn
              </a>
              <a href="https://github.com/yogeshroy72" target="_blank" rel="noreferrer">
                <GithubIcon /> GitHub
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="footer shell">
        <p>© 2026 Yogesh Roy. Designed with purpose.</p>
        <div>
          <span>Kathmandu, Nepal</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
