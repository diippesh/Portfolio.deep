import { useEffect, useState } from 'react'
import profileImg from '../profile.png'
import resumeUrl from '../Deepesh_Bhatiya_Resume.pdf?url'
import OrbitRing from './Components/Visuals/OrbitRing'
import AgentNetwork from './Components/Visuals/AgentNetwork'
import RagPipeline from './Components/Visuals/RagPipeline'

const EMAIL = 'dipeshbhatiya317@gmail.com'

const navItems = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['capstone', 'Capstone'],
  ['work', 'Projects'],
  ['contact', 'Contact'],
]

const capstones = [
  {
    badge: 'Capstone 01',
    title: 'HelpHive',
    subtitle: 'Enterprise Multi-Agent Customer Support System',
    description:
      'A production-style support platform in which a supervisor agent routes every customer request to specialised order, policy, approval and answer agents. Policy answers are grounded in a Pinecone knowledge base, refunds pause for human review, and each input passes through layered guardrails before it reaches the workflow.',
    flow: ['Customer', 'Guardrails', 'Supervisor', 'Order · Policy · Approval', 'Answer'],
    highlights: [
      'Supervisor-routed LangGraph workflow with separate paths for order status, refunds, policy and memory questions.',
      'Human-in-the-loop refund approval backed by PostgreSQL checkpointing, so a paused case resumes exactly where it stopped.',
      'Policy RAG on Pinecone with Amazon Titan embeddings, plus thread-isolated semantic memory and conversation history.',
      'Layered security: NVIDIA NeMo Guardrails, deterministic prompt-injection defences, untrusted-context handling and human-gated tool actions.',
      'Agent event tracing and observability with GlassFlow Rius; AWS Bedrock (Amazon Nova) with a configurable Gemini fallback.',
      'Shipped with Docker and Amazon ECR to AWS EC2 through GitHub Actions CI/CD with a health-checked rollout.',
    ],
    stack: ['Python', 'LangGraph', 'FastAPI', 'AWS Bedrock', 'Amazon Nova', 'Titan Embeddings', 'Pinecone', 'PostgreSQL', 'NeMo Guardrails', 'GlassFlow Rius', 'Docker', 'Amazon ECR', 'AWS EC2', 'GitHub Actions'],
    live: 'http://3.105.18.206:8000/',
    github: 'https://github.com/diippesh/Agentic_Customer_Support',
  },
  {
    badge: 'Capstone 02',
    title: 'Polymath AI',
    subtitle: 'Agentic AI Assistant with MCP and RAG',
    description:
      'One conversational interface that decides which tool to use. It tracks job applications through a custom MCP server, answers questions from uploaded PDFs with page-level citations, and pulls live web, weather and stock data. Sensitive actions wait for explicit human approval.',
    flow: ['User', 'LangGraph agent', 'MCP · RAG · Live data', 'Grounded answer'],
    highlights: [
      'Stateful LangGraph agent on Gemini with LLM-driven tool calling across web search, retrieval, finance, weather and computation.',
      'Custom MCP server (FastMCP) powering a job-application tracker, with per-user data isolation.',
      'Conversation-scoped RAG: a separate FAISS index per chat with Gemini embeddings, citing file name and page number.',
      'Human-in-the-loop approval for sensitive actions, secure authentication and SQLite checkpointing for persistent conversations.',
      'Ruff linting and a Pytest suite gate every release; a non-root Docker image with a health check deploys to AWS EC2 automatically.',
    ],
    stack: ['Python', 'LangGraph', 'LangChain', 'MCP (FastMCP)', 'Google Gemini', 'FAISS', 'SQLite', 'Streamlit', 'Docker', 'GitHub Actions', 'AWS EC2'],
    live: 'http://3.105.18.206:8501/',
    github: 'https://github.com/diippesh/Agentic-AI',
  },
]

const projects = [
  {
    number: '01',
    type: 'AI APPLICATION · DATA',
    title: 'NL2SQL Query Engine',
    description:
      'A text-to-SQL engine that lets non-technical users query a database in plain English, validates the generated SQL, and turns the result into an interactive chart.',
    stack: ['Python', 'FastAPI', 'LangChain', 'Google Gemini', 'PostgreSQL', 'Pydantic', 'Plotly'],
    details: ['Schema-aware prompt engineering', 'Structured output and SQL validation', 'CSV, Excel and JSON export'],
    links: [{ label: 'GitHub', url: 'https://github.com/diippesh/NL2SQL' }],
  },
  {
    number: '02',
    type: 'RAG · EVALUATION',
    title: 'PDF RAG Chatbot',
    description:
      'A document Q&A system built for grounded answers. Retrieval reranking and RAGAS evaluation make every improvement measurable instead of guesswork.',
    stack: ['Python', 'LangChain LCEL', 'FAISS', 'Groq', 'Llama 3.1', 'RAGAS'],
    details: ['Semantic PDF retrieval', 'Retrieval reranking', 'Faithfulness and relevancy benchmarks'],
    links: [{ label: 'GitHub', url: 'https://github.com/diippesh/PDFRAGCHATBOT' }],
  },
  {
    number: '03',
    type: 'FULL-STACK · DELIVERY',
    title: 'Tiffin Service',
    description:
      'A full-stack tiffin delivery application that makes recurring meal ordering simple for customers and manageable for the service team.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    details: ['Meal subscription flow', 'Customer-friendly ordering', 'Responsive web experience'],
    links: [{ label: 'View project', url: 'https://the-tiffin-wala.vercel.app/' }],
  },
  {
    number: '04',
    type: 'FULL-STACK · REAL ESTATE',
    title: 'Dream Homes',
    description:
      'A full-stack real estate platform for browsing, discovering and exploring properties through a clean, responsive interface.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    details: ['Property discovery', 'Responsive listing experience', 'Full-stack web architecture'],
    links: [{ label: 'View project', url: 'https://dream-homes-gh37.onrender.com/' }],
  },
]

const skillGroups = [
  ['Languages', 'Python', 'SQL', 'C++', 'JavaScript'],
  ['Generative AI', 'LLMs', 'RAG', 'Advanced RAG', 'Agentic RAG', 'GraphRAG', 'Hybrid Search', 'Prompt Engineering', 'Embeddings', 'Reranking'],
  ['Agentic AI', 'LangGraph', 'LangChain', 'CrewAI', 'Multi-Agent Systems', 'MCP', 'Tool Calling', 'Agent Memory', 'HITL', 'Checkpointing'],
  ['Evaluation & Observability', 'LLM Evaluation', 'RAGAS', 'LLM-as-a-Judge', 'Golden Datasets', 'Regression Evaluation', 'Prompt Versioning', 'LLMOps'],
  ['LLM Security', 'Guardrails', 'Prompt Injection Mitigation', 'PII Protection'],
  ['Reliability', 'Fallback Strategies', 'Fault Tolerance', 'Retry & Timeout Handling', 'Infinite Loop Prevention'],
  ['LLM Platforms', 'AWS Bedrock (Agents, Knowledge Bases)', 'Google Gemini', 'OpenAI API', 'Groq', 'Hugging Face', 'Fine-tuning (LoRA)'],
  ['Databases & Vector Stores', 'PostgreSQL', 'SQLite', 'MongoDB', 'Pinecone', 'FAISS', 'ChromaDB', 'OpenSearch'],
  ['Backend & APIs', 'FastAPI', 'REST APIs', 'Async Programming', 'OAuth2', 'JWT', 'Pydantic', 'Pytest', 'boto3'],
  ['Cloud & DevOps', 'AWS (Bedrock, EC2, ECR, Lambda, S3)', 'Azure (SQL, Blob Storage)', 'Docker', 'CI/CD', 'GitHub Actions', 'Git', 'Linux'],
  ['System Design & Tools', 'Microservices', 'Scalability', 'SOLID', 'Caching', 'HTML', 'CSS', 'React.js (Basic)', 'Streamlit', 'Postman'],
  ['CS Fundamentals', 'Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('portfolio-theme') === 'dark')

  useEffect(() => {
    localStorage.setItem('portfolio-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  const closeMenu = () => setMenuOpen(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <div className={`site-shell ${darkMode ? 'dark-mode' : ''}`}>
      <nav className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">DB</span>
          <span>Deepesh Bhatiya</span>
        </a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span />
          <span />
        </button>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-resume" href={resumeUrl} target="_blank" rel="noreferrer">Resume <span>↗</span></a>
        </div>
        <button className="theme-toggle" type="button" onClick={() => setDarkMode(!darkMode)} aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}>
          <span>{darkMode ? '☼' : '☾'}</span> {darkMode ? 'Light' : 'Dark'}
        </button>
      </nav>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Open to new opportunities</p>
            <h1>Building the<br /><em>intelligence</em> behind<br />better products.</h1>
            <p className="hero-intro">
              I&apos;m Deepesh, a Generative AI Engineer who designs agentic systems, RAG pipelines and LLM-powered backend services, and takes them from agent design and evaluation all the way to deployment on AWS.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#capstone">View capstone projects <span>↓</span></a>
              <a className="button button-outline" href={resumeUrl} download="Deepesh_Bhatiya_Resume.pdf">Download resume <span>↓</span></a>
              <a className="text-link" href={`mailto:${EMAIL}`}>Let&apos;s talk <span>↗</span></a>
            </div>
          </div>
          <div className="hero-photo">
            <OrbitRing />
            <div className="photo-frame">
              <img src={profileImg} alt="Portrait of Deepesh Bhatiya" />
            </div>
            <div className="photo-caption">
              <strong>Deepesh Bhatiya</strong>
              <span>Generative AI Engineer</span>
            </div>
          </div>
        </section>

        <section className="proof-strip">
          <div><strong>1.2</strong><span>years building<br />GenAI systems</span></div>
          <div><strong>2</strong><span>agentic systems<br />live on AWS</span></div>
          <div><strong>700+</strong><span>competitive coding<br />problems solved</span></div>
          <div><strong>1622</strong><span>LeetCode<br />peak rating</span></div>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 / About me</p>
            <h2>Curious by nature.<br /><em>Precise by practice.</em></h2>
            <AgentNetwork />
          </div>
          <div className="about-content">
            <p className="lead-copy">I&apos;m a Generative AI Engineer working where backend engineering meets applied AI, turning messy workflows and unstructured knowledge into systems reliable enough to run a business on.</p>
            <p className="muted-copy">My work spans multi-agent orchestration, retrieval pipelines, LLM security and evaluation, and the delivery side as well: Docker, CI/CD and AWS. I care about the details that make AI dependable: grounded answers, human approval for risky actions, observable behaviour and measurable quality. A full-stack background in React, Node.js and MongoDB helps me build the product around the model, not just the model itself.</p>
            <div className="education-card">
              <span className="card-label">Education</span>
              <div><strong>MCA · 7.99 CGPA</strong><span>NIT Jamshedpur · 2022 — 2025</span></div>
              <div><strong>BCA · 71.71%</strong><span>SVIM, Indore · 2018 — 2021</span></div>
            </div>
            <div className="education-card achievement-card">
              <span className="card-label">Achievements</span>
              <div><strong>LeetCode · Peak 1622</strong><span>500+ problems solved</span></div>
              <div><strong>CodeChef · Peak 1619</strong><span>200+ solved · Global ranks 130, 145 (Div 3), 188, 275</span></div>
              <div><strong>Leadership</strong><span>Joint Coordinator, cultural event at NIT Jamshedpur</span></div>
              <div><strong>Community service</strong><span>Completed a 7-day NSS volunteer camp</span></div>
            </div>
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap">
            <div className="section-heading row-heading">
              <p className="eyebrow">02 / Experience</p>
              <span className="heading-note">The work behind the work</span>
            </div>
            <div className="experience-item">
              <div className="experience-aside">
                <div className="experience-date">AUG 2025<br />— OCT 2026</div>
                <RagPipeline />
              </div>
              <div className="experience-main">
                <p className="role-kicker">Fractal Analytics · Full-time</p>
                <h2>GenAI Engineer</h2>
                <p>Built enterprise-grade agentic applications and LLM-powered backend services for trade-settlement operations and conversational analytics.</p>
                <div className="tradeops">
                  <h3>TradeOps</h3>
                  <span className="project-tag">Agentic trade-settlement automation</span>
                </div>
                <ul>
                  <li>Engineered an end-to-end agentic platform that automates trade monitoring, client communication, follow-ups and escalation through the Microsoft Graph API, with scheduled background processing on a 5-minute refresh, parallel execution and automated reminders.</li>
                  <li>Designed a multi-agent LangGraph workflow in which an orchestrator coordinates monitoring, drafting, verification, response-analysis and reminder agents through shared state and conditional routing.</li>
                  <li>Improved the accuracy and consistency of LLM-generated emails with prompt engineering, structured inputs and pre-send verification, validated by automated Pytest suites. Built response handling that classifies client replies and routes each case to clarification, follow-up or the operations team.</li>
                  <li>Architected scalable FastAPI services for analytics and conversational AI, applying multi-source integration and LangGraph workflows to enterprise document Q&amp;A (RAG).</li>
                </ul>
                <p className="exp-tech">Python · LangGraph · FastAPI · SQLite · GPT-4o-mini · Microsoft Graph API · Pytest</p>
              </div>
            </div>
          </div>
        </section>

        <section className="capstone-section" id="capstone">
          <div className="section-wrap">
            <div className="section-heading row-heading capstone-heading">
              <p className="eyebrow">03 / Capstone projects</p>
              <span className="heading-note">Designed, built and deployed end to end</span>
            </div>
            <h2 className="capstone-title">Two flagship systems,<br /><em>live on AWS.</em></h2>
            <div className="capstone-list">
              {capstones.map((project) => (
                <article className="capstone-card" key={project.title}>
                  <div className="cap-main">
                    <span className="cap-badge">{project.badge}</span>
                    <h3>{project.title}</h3>
                    <p className="cap-subtitle">{project.subtitle}</p>
                    <p className="cap-desc">{project.description}</p>
                    <div className="cap-flow" aria-label="Request flow">
                      {project.flow.map((step) => <span key={step}>{step}</span>)}
                    </div>
                    <div className="cap-actions">
                      <a className="cap-btn cap-btn-primary" href={project.live} target="_blank" rel="noreferrer">Live demo <span>↗</span></a>
                      <a className="cap-btn cap-btn-ghost" href={project.github} target="_blank" rel="noreferrer">Source code <span>↗</span></a>
                    </div>
                  </div>
                  <div className="cap-side">
                    <h4>What it does</h4>
                    <ul className="cap-highlights">
                      {project.highlights.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <div className="cap-stack">
                      {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap work-section" id="work">
          <div className="section-heading row-heading">
            <p className="eyebrow">04 / More projects</p>
            <span className="heading-note">Systems, not just screens</span>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top"><span>{project.number}</span><span>{project.type}</span></div>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <div className="project-details">{project.details.map((detail) => <span key={detail}>↳ {detail}</span>)}</div>
                <div className="stack">
                  {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
                  {project.links.map((link) => (
                    <a key={link.url} className="project-link" href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section">
          <div className="section-wrap">
            <div className="section-heading"><p className="eyebrow">05 / Toolkit</p><h2>Tools I use to<br /><em>make things real.</em></h2></div>
            <div className="skills-grid">{skillGroups.map(([title, ...skills]) => <div className="skill-group" key={title}><h3>{title}</h3><div>{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div><p className="eyebrow">06 / Contact</p><h2>Have a problem<br />worth <em>solving?</em></h2><p className="contact-copy">I&apos;m always interested in thoughtful products, hard engineering challenges, and conversations about applied AI.</p><a className="email-link" href={`mailto:${EMAIL}`}>{EMAIL} <span>↗</span></a><div className="social-links"><a href="https://github.com/diippesh" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/deepesh-bhatiya-1b6798188" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://leetcode.com/u/diippesh/" target="_blank" rel="noreferrer">LeetCode ↗</a><a href="https://www.codechef.com/users/diippesh" target="_blank" rel="noreferrer">CodeChef ↗</a><a href={resumeUrl} target="_blank" rel="noreferrer">Resume ↗</a></div></div>
          <form className="contact-form" onSubmit={handleSubmit}><label htmlFor="name">Your name</label><input id="name" name="name" required placeholder="How should I call you?" /><label htmlFor="email">Your email</label><input id="email" name="email" type="email" required placeholder="you@company.com" /><label htmlFor="message">Your message</label><textarea id="message" name="message" required rows="3" placeholder="Tell me a little about it..." /><button className="button button-primary" type="submit">Send message <span>↗</span></button></form>
        </section>
      </main>
      <footer><div className="section-wrap footer-inner"><span>© {new Date().getFullYear()} Deepesh Bhatiya</span><span>Built with curiosity & care</span><div><a href="#home">Back to top ↑</a></div></div></footer>
    </div>
  )
}

export default App
