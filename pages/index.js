import Layout from '../components/Layout';
import { trackGoal, goalFromHref } from '../components/analytics';
import NowSection from '../components/NowSection';
import XPostsPanel from '../components/XPostsPanel';
import XLogo from '../components/XLogo';
import {
  Mail, Phone, MapPin, Linkedin, Github, Globe,
  Database, Code, Cloud, Server, BarChart,
  Workflow, Zap, GitBranch, Settings, Brain
} from 'lucide-react';

const resumeData = {
  name: "Aram Christian Morcecian",
  contact: {
    phone: "+54 911 6941 8682",
    email: "amorcecian@gmail.com",
    location: "Buenos Aires, Argentina",
    linkedin: "http://linkedin.com/in/aram-morcecian",
    x: "https://x.com/arammorz",
  },
  summary: "Staff Data & AI Engineer with 10+ years of hands-on experience administering databases, building cloud infrastructure on AWS/GCP, and engineering data pipelines at scale. Expert in SQL, data modeling, ETL/ELT design, and BI tooling. Recently expanded into AI/LLM engineering, building RAG systems, multi-agent workflows, and LLM-powered products in production. Proven communicator who bridges engineering, product, and analytics teams across global, async organizations.",
  skills: [
    { name: "SQL", icon: Database, category: "Database" },
    { name: "Python", icon: Code, category: "Programming" },
    { name: "AWS", icon: Cloud, category: "Cloud" },
    { name: "GCP", icon: Cloud, category: "Cloud" },
    { name: "Azure", icon: Cloud, category: "Cloud" },
    { name: "RAG", icon: Brain, category: "AI" },
    { name: "LangChain", icon: Brain, category: "AI" },
    { name: "Prompt Engineering", icon: Brain, category: "AI" },
    { name: "Vector Databases", icon: Brain, category: "AI" },
    { name: "Serverless Computing", icon: Zap, category: "Architecture" },
    { name: "Event Streaming", icon: Workflow, category: "Data Engineering" },
    { name: "AWS Kinesis", icon: Workflow, category: "Data Engineering" },
    { name: "SQS", icon: Server, category: "Infrastructure" },
    { name: "SNS", icon: Server, category: "Infrastructure" },
    { name: "dbt", icon: Settings, category: "Data Engineering" },
    { name: "AWS Glue Studio", icon: Settings, category: "Data Engineering" },
    { name: "PDI", icon: Settings, category: "Data Engineering" },
    { name: "Apache Airflow", icon: Workflow, category: "Data Engineering" },
    { name: "Kafka", icon: Workflow, category: "Data Engineering" },
    { name: "Snowflake", icon: Database, category: "Database" },
    { name: "Redshift", icon: Database, category: "Database" },
    { name: "BigQuery", icon: Database, category: "Database" },
    { name: "Power BI", icon: BarChart, category: "Analytics" },
    { name: "Tableau", icon: BarChart, category: "Analytics" },
    { name: "Terraform", icon: Settings, category: "Infrastructure" },
    { name: "GitHub Actions", icon: GitBranch, category: "DevOps" }
  ],
  experience: [
    {
      company: "Robots & Pencils",
      period: "08/2026 – Present",
      title: "Staff Data Engineer",
      intro: "Staff Data Engineer across client engagements, designing data architectures and defining how AI and data-intensive products access and interact with enterprise data platforms, from discovery through implementation.",
      projects: [
        {
          name: "Healthcare client: virtual nursing platform",
          responsibilities: [
            "Contributed to the architecture of an AWS-based orchestration layer for a hospital virtual-nursing platform, integrating EHR (Epic) and ADT admission data, third-party camera systems and analytics behind role-based views, alerts and video visits.",
            "Led the real-time translation proof of concept: designed the translation state model and language-switching flow and validated Azure Speech coverage, delivering a nurse-controlled MVP with live captions in about nine languages.",
          ],
        },
        {
          name: "Mining client: semantic layer POC",
          responsibilities: [
            "Designed the data foundation for a semantic-layer proof of concept comparing actual and declared workforce capacity across seven sites, including contractor labor attribution from purchase-order and service-entry data.",
            "Built the Snowflake-to-AWS data path (S3, then Aurora/RDS) under strict data-residency rules, feeding a dbt bronze/silver/gold model behind a question-answering API and dashboards.",
            "Provisioned environments with Terraform, including network access controls and service-account permissions, and defined the connectivity flow for the client's security review.",
          ],
        },
      ],
    },
    {
      company: "SnappyBits",
      period: "02/2026 – 08/2026",
      title: "Senior Data & AI Engineer",
      responsibilities: [
        "Designing and building AWS-based ETL pipelines using Lambda Functions, API Gateway, Glue Jobs, Redshift, and SQL Server to support data-intensive client workflows.",
        "Architected an account intelligence pipeline (multi-provider web search abstraction layer using Gemini + Google Search grounding, OpenAI, and Bright Data) deployed on AWS ECS via FastAPI; enables automated research and enrichment of B2B accounts at scale.",
        "Built LLM-powered competitive intelligence tooling for MercadoLibre: real-time price monitoring, catalog scraping, and seller analytics using Claude and OpenAI APIs, Python, and PostgreSQL.",
        "Designed multi-agent AI systems using Claude Code and Vertex AI (GCP); implemented RAG pipelines and prompt engineering patterns for document Q&A and structured data extraction workflows.",
      ],
    },
    {
      company: "Leeo Insurance",
      period: "11/2025 – 02/2026",
      title: "Senior Data Engineer (Contract)",
      responsibilities: [
        "Built and maintained ETL pipelines to ingest and transform insurance data for analytics and reporting.",
        "Worked with data analysts to design reliable data models and schemas.",
        "Implemented automated data quality checks and monitoring.",
        "Optimized SQL queries for performance and cost-efficiency.",
        "Developed dbt models and CI pipelines to ensure reliable transformations and promote modular, testable data code.",
        "Tuned AWS resources (EC2, RDS, Glue, and S3) and implemented cost-optimization strategies for ETL workloads.",
      ],
    },
    {
      company: "Allurion Technologies",
      period: "08/2021 – 08/2025",
      title: "Senior Data Engineer – Technical Lead",
      responsibilities: [
        "Led the design and maintenance of AWS-based data infrastructure.",
        "Led cross-functional teams in data integration projects across Marketing, Product, and Analytics.",
        "Developed Python APIs and AWS Glue pipelines (Python and PySpark) for data integration.",
        "Built a Natural‑Language‑to‑Analytics application with LangChain agentic workflows that converts user questions into SQL, executes against Snowflake, and returns visualizations or narratives, cutting ad‑hoc BI requests by 40 %.",
        "Participated in the design and rollout of Coach Iris, an LLM‑powered digital health coach using a Retrieval‑Augmented Generation (RAG) architecture; boosted weekly patient engagement by 25 %.",
        "Developed ETL jobs using dbt.",
        "Implemented serverless architecture solutions using AWS Lambda and API Gateway.",
        "Designed scalable analytics architecture in Snowflake.",
        "Architected real-time streaming data pipelines using Kafka and AWS Kinesis.",
        "Utilized AWS services (Athena, Lambda, API Gateway) for efficient data processing.",
        "Integrated data from GCP (BigQuery, Cloud Storage, Google Analytics) and Azure (Power BI).",
      ],
    },
    {
      company: "Globant",
      period: "10/2020 – 08/2021",
      title: "Data Architect",
      responsibilities: [
        "Implemented data solutions using the Hadoop framework and AWS services.",
        "Designed scalable SQL and NoSQL databases for analytics projects.",
        "Developed event-driven architectures using messaging services (SNS/SQS).",
        "Created and maintained technical documentation for enterprise data initiatives.",
      ],
    },
    {
      company: "ExxonMobil GBG",
      period: "06/2019 – 10/2020",
      title: "Data Engineer",
      responsibilities: [
        "Conducted ETL processes using Python and SQL.",
        "Developed and maintained APIs for data access.",
        "Created interactive dashboards using Power BI and Tableau.",
        "Collaboratively worked within an Agile framework to enhance project delivery.",
      ],
    },
     {
      company: "Buenos Aires City Government",
      period: "06/2015 – 05/2019",
      roles: [
        {
          title: "Data Integrator Specialist",
          period: "01/2018 – 05/2019",
          responsibilities: [
            "Used PDI (Pentaho Data Integrator) to collect data from monitoring systems (e.g., Cisco Meraki, PRTG, Nagios).",
            "Parsed and manipulated JSON and XML files, ensuring clean and unified datasets.",
            "Loaded data into databases to support visualization teams.",
          ],
        },
        {
          title: "Ssr. Database Administrator",
          period: "06/2015 – 05/2019",
          responsibilities: [
            "Managed databases across technologies such as Oracle, MySQL, PostgreSQL, and SQL Server.",
            "Handled backup and recovery operations (RMAN), database migrations, and disaster recovery implementations.",
            "Performed patch applications and server monitoring for optimal performance.",
          ],
        },
      ]
    },
    {
      company: "Snappy Bits",
      period: "04/2014 – 08/2017",
      title: "Data Consultant",
      responsibilities: [
        "Specialized in Oracle database performance tuning and BI solutions.",
        "Developed ETL processes and data models to improve data management.",
      ],
    },
    {
      company: "Kenaz IT",
      period: "05/2012 – 07/2014",
      title: "IT Support Lead",
      responsibilities: [
        "Led a team of 3–6 IT support staff.",
        "Administered SQL Server and Windows systems, including file servers, DNS, and Exchange 2010.",
      ],
    },
    {
      company: "MR Ingeniería Informática",
      period: "04/2010 – 03/2012",
      title: "IT Support Analyst",
      responsibilities: [
        "Provided Level 3 IT support and maintained Windows systems.",
        "Ensured server and network stability for business continuity.",
      ],
    },
  ],
  education: [
    {
      degree: "Engineer's Degree, Software Engineering",
      institution: "Universidad Argentina de la Empresa (UADE)",
      year: "2020",
    },
    {
      degree: "Bachelor's Degree, IT Analyst",
      institution: "Universidad Argentina de la Empresa (UADE)",
      year: "2017",
    },
    {
      degree: "High School Diploma, Telecommunications Oriented Electronic Technician",
      institution: "Instituto Industrial Luis A. Huergo",
      year: "2011",
    },
  ],
  certifications: [
    {
      name: "Apache Airflow Fundamentals",
      date: "March 2021",
    },
    {
      name: "Oracle Database 12c New Features for Administrators",
      date: "2017",
    },
  ],
};

const SectionTitle = ({ title }) => (
  <h2 className="text-2xl font-bold text-vercel-text dark:text-vercel-text-dark border-b-2 border-vercel-border dark:border-vercel-border-dark pb-2 mb-6">{title}</h2>
);

const ContactItem = ({ icon: Icon, text, href }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => trackGoal(goalFromHref(href))} className="flex items-center gap-2 text-vercel-text dark:text-vercel-text-dark hover:text-vercel-accent dark:hover:text-vercel-accent-dark transition-colors duration-300">
    <Icon size={16} />
    <span>{text}</span>
  </a>
);

const SkillItem = ({ skill }) => (
  <div className="flex items-center gap-3 py-2">
    <div className="flex-shrink-0">
      <skill.icon size={18} className="text-vercel-accent dark:text-vercel-accent-dark" />
    </div>
    <div className="flex-grow">
      <span className="text-vercel-text dark:text-vercel-text-dark font-medium">{skill.name}</span>
      <span className="text-vercel-text dark:text-vercel-text-dark text-sm ml-2 opacity-75">• {skill.category}</span>
    </div>
  </div>
);

export default function Home() {
  return (
    <Layout title={`${resumeData.name} | Data Architect & Engineer`}>
      <div>
        {/* Header Section */}
        <header className="text-center mb-10 border-b border-vercel-border dark:border-vercel-border-dark pb-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-6">
            <div className="flex-shrink-0">
              <img
                src="/profile.jpg"
                alt="Aram Christian Morcecian"
                width={180}
                height={180}
                className="rounded-full shadow-lg border-4 border-vercel-border dark:border-vercel-border-dark"
              />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-vercel-text dark:text-vercel-text-dark">{resumeData.name}</h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm mt-6">
            <ContactItem icon={Phone} text={resumeData.contact.phone} href={`tel:${resumeData.contact.phone}`} />
            <ContactItem icon={Mail} text={resumeData.contact.email} href={`mailto:${resumeData.contact.email}`} />
            <div className="flex items-center gap-2 text-vercel-text dark:text-vercel-text-dark">
              <MapPin size={16} />
              <span>{resumeData.contact.location}</span>
            </div>
            <ContactItem icon={Linkedin} text="LinkedIn Profile" href={resumeData.contact.linkedin} />
            <ContactItem icon={XLogo} text="X Profile" href={resumeData.contact.x} />
          </div>
        </header>

        <NowSection />

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
          {/* Main column */}
          <div className="order-2 lg:order-1">
            {/* Summary Section */}
            <section className="mb-10">
              <p className="text-lg text-vercel-text dark:text-vercel-text-dark leading-relaxed">{resumeData.summary}</p>
            </section>

            {/* Skills Section */}
            <section className="mb-10">
              <SectionTitle title="Technical Skills" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {resumeData.skills.map((skill) => (
                  <SkillItem key={skill.name} skill={skill} />
                ))}
              </div>
            </section>

            {/* Work Experience Section */}
            <section className="mb-10">
              <SectionTitle title="Work Experience" />
              {resumeData.experience.map((job, index) => (
                <div key={index} className="mb-8 p-6 bg-opacity-50 bg-gray-100 dark:bg-opacity-50 dark:bg-gray-700 rounded-lg shadow hover:shadow-lg transition-shadow duration-300 text-vercel-text dark:text-vercel-text-dark">
                  <h3 className="text-xl font-semibold text-vercel-text dark:text-vercel-text-dark">{job.company}</h3>
                  <p className="text-sm text-vercel-text dark:text-vercel-text-dark opacity-75 mb-1">{job.period}</p>
                  {job.title && <h4 className="text-lg font-medium text-vercel-accent dark:text-vercel-accent-dark mb-3">{job.title}</h4>}
                  {job.intro && <p className="text-vercel-text dark:text-vercel-text-dark mb-3">{job.intro}</p>}
                  {job.projects && job.projects.map((project, projectIndex) => (
                    <div key={projectIndex} className={projectIndex > 0 ? "mt-4" : ""}>
                      <h5 className="font-semibold text-vercel-text dark:text-vercel-text-dark mb-2">{project.name}</h5>
                      <ul className="list-disc list-inside text-vercel-text dark:text-vercel-text-dark space-y-1 pl-4">
                        {project.responsibilities.map((responsibility, i) => (
                          <li key={i}>{responsibility}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {job.responsibilities && (
                    <ul className="list-disc list-inside text-vercel-text dark:text-vercel-text-dark space-y-1 pl-4">
                      {job.responsibilities.map((responsibility, i) => (
                        <li key={i}>{responsibility}</li>
                      ))}
                    </ul>
                  )}
                  {job.roles && job.roles.map((role, roleIndex) => (
                    <div key={roleIndex} className="mt-4 pt-4 border-t border-vercel-border dark:border-vercel-border-dark">
                       <h4 className="text-lg font-medium text-vercel-accent dark:text-vercel-accent-dark mb-1">{role.title}</h4>
                       <p className="text-sm text-vercel-text dark:text-vercel-text-dark opacity-75 mb-2">{role.period}</p>
                       <ul className="list-disc list-inside text-vercel-text dark:text-vercel-text-dark space-y-1 pl-4">
                        {role.responsibilities.map((responsibility, i) => (
                            <li key={i}>{responsibility}</li>
                        ))}
                        </ul>
                    </div>
                  ))}
                </div>
              ))}
            </section>

            {/* Education Section */}
            <section className="mb-10">
              <SectionTitle title="Education" />
              {resumeData.education.map((edu, index) => (
                <div key={index} className="mb-6 p-4 bg-opacity-50 bg-gray-100 dark:bg-opacity-50 dark:bg-gray-700 rounded-lg shadow hover:shadow-lg transition-shadow duration-300 text-vercel-text dark:text-vercel-text-dark">
                  <h3 className="text-lg font-semibold text-vercel-text dark:text-vercel-text-dark">{edu.degree}</h3>
                  <p className="text-vercel-text dark:text-vercel-text-dark opacity-75">{edu.institution}</p>
                  <p className="text-sm text-vercel-text dark:text-vercel-text-dark opacity-75">{edu.year}</p>
                </div>
              ))}
            </section>

            {/* Certifications Section */}
            <section>
              <SectionTitle title="Certifications" />
              {resumeData.certifications.map((cert, index) => (
                <div key={index} className="mb-6 p-4 bg-opacity-50 bg-gray-100 dark:bg-opacity-50 dark:bg-gray-700 rounded-lg shadow hover:shadow-lg transition-shadow duration-300 text-vercel-text dark:text-vercel-text-dark">
                  <h3 className="text-lg font-semibold text-vercel-text dark:text-vercel-text-dark">{cert.name}</h3>
                  <p className="text-sm text-vercel-text dark:text-vercel-text-dark opacity-75">{cert.date}</p>
                </div>
              ))}
            </section>
          </div>

          {/* Sidebar column */}
          <div className="order-1 lg:order-2 mb-10 lg:mb-0">
            <XPostsPanel />
          </div>
        </div>
      </div>
    </Layout>
  );
} 