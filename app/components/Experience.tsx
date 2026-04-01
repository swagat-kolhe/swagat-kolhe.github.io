'use client';

import { useState } from 'react';

const experiences = [
  {
    id: 1,
    company: 'SAP Ariba Inc',
    role: 'Senior Developer',
    duration: 'Nov 2023 - Present',
    location: 'Plano, TX, USA',
    description: 'Leading development of enterprise procurement solutions, architecting microservices, and driving technical excellence across cross-functional teams.',
    highlights: [
      'Spearheaded the modernization of SAP Business Network, transforming a legacy monolithic application into a scalable microservices architecture, resulting in improved system performance and maintainability.',
      'Led and mentored a cross-functional team of 7 engineers, coordinating seamlessly with offshore teams in India and China to deliver projects on time and within scope.',
      'Orchestrated the seamless integration of microservices into the SAP Business Network ecosystem, collaborating with diverse stakeholders to ensure alignment with business objectives.',
      'Architected and executed the migration of on-premises infrastructure to SAP BTP Cloud, leveraging SAP CAP framework, Spring Boot, Kafka, Kubernetes, and AngularJS to achieve enhanced scalability and reduced operational costs.',
      'Championed clean architecture principles including Domain-Driven Design (DDD), Test-Driven Development (TDD), SAGA patterns, and CQRS to deliver robust, maintainable microservices.',
      'Delivered end-to-end full-stack solutions, implementing Docker containerization and Kubernetes Kyma orchestration for streamlined deployment workflows.',
      'Authored comprehensive technical documentation including architecture diagrams, design specifications, and knowledge base wikis to facilitate team onboarding and knowledge transfer.',
      'Served as primary technical liaison with product owners and project managers, providing strategic updates on project milestones, risk assessments, and action plans.',
      'Engineered scalable, fault-tolerant workflow orchestration using Temporal.io, significantly improving reliability and observability of distributed background processes.',
      'Led the migration of legacy asynchronous systems to Temporal, eliminating manual intervention requirements and reducing failure recovery time by 60%.',
      'Designed and implemented long-running distributed workflows with Temporal to manage complex, stateful business operations across multiple microservices.',
      'Optimized activity and workflow definitions to coordinate microservices efficiently, ensuring high throughput and reliability in asynchronous operations.',
      'Developed and consumed OData APIs to enable seamless data integration across enterprise systems.',
      'Established robust CI/CD pipelines using ADO Hyperspace, integrating comprehensive security scanning with SonarQube, Checkmarx, and Black Duck to ensure code quality and vulnerability-free releases.',
      'Implemented enterprise-grade observability solutions using Dynatrace APM and Splunk logging, enabling proactive monitoring and rapid incident resolution.',
      'Leveraged Split.io for feature flag management, enabling controlled production rollouts and A/B testing with minimal risk.',
      'Pioneered the development of LLM-powered applications using OpenAI API, building custom AI agents and tools that enhanced operational efficiency and user experience.',
      'Designed and implemented advanced prompt engineering strategies to optimize AI model outputs, delivering contextually relevant and high-quality responses.',
      'Played a pivotal role in performance optimization, conducting rigorous testing and debugging to ensure microservices met enterprise-grade reliability standards.',
    ],
    technologies: ['Java', 'Spring Boot', 'SAP BTP', 'SAP CAP', 'Kafka', 'Kubernetes', 'Docker', 'Temporal.io', 'OpenAI API', 'GraphQL'],
  },
  {
    id: 2,
    company: 'Globallogic Inc (Hitachi Group)',
    role: 'Lead Software Engineer',
    duration: 'Sep 2018 - Oct 2023',
    location: 'Overland Park, KS, USA',
    description: 'Served as Lead Software Engineer delivering end-to-end solutions for enterprise clients in telecommunications and healthcare domains.',
    highlights: [
      'Directed project development and architectural strategy while mentoring a team of engineers, fostering professional growth and technical excellence.',
      'Architected highly scalable distributed systems utilizing messaging technologies including Apache Kafka, ActiveMQ, RabbitMQ, and IBM MQ to handle millions of events daily.',
      'Developed robust messaging layers supporting JMS and MQTT protocols, enabling reliable asynchronous event-driven communication across enterprise systems.',
      'Leveraged cutting-edge technologies and frameworks including Spring Boot, Spring Security, Spring Batch, Spring Cloud, and Hibernate to deliver enterprise-grade solutions.',
      'Championed software engineering best practices including SOLID principles, design patterns, and Agile methodologies to ensure code quality and team productivity.',
      'Designed and optimized database architectures across RDBMS (Oracle, MySQL, PostgreSQL, MS SQL Server) and NoSQL (Redis, MongoDB, Elasticsearch, Cassandra) platforms.',
      'Architected cloud-native solutions on AWS, leveraging EC2, S3, Lambda, API Gateway, SQS, Kinesis, Cognito, and CloudWatch to build highly available, cost-effective applications.',
      'Designed comprehensive API specifications using OpenAPI/Swagger for REST and WSDL for SOAP services, ensuring clear documentation and seamless integration.',
      'Created detailed UML diagrams including use-case, sequence, and architecture diagrams to communicate technical designs to stakeholders effectively.',
      'Led critical data migration initiatives, successfully transitioning systems from on-premises infrastructure to cloud platforms with zero data loss.',
      'Implemented robust data security measures using industry-standard encryption techniques including PGP, SHA, RSA, and HMAC to protect sensitive information.',
      'Strengthened application security by implementing OAuth 2.0, SSO, SAML, and JWT authentication mechanisms, ensuring compliance with enterprise security standards.',
      'Ensured regulatory compliance with PCI-DSS, HIPAA, PHI, PII, and SOC2 standards, conducting security audits and implementing necessary controls.',
      'Deployed containerized microservices using Docker and Kubernetes/AWS EKS, achieving improved scalability and resource utilization.',
      'Automated CI/CD pipelines using Jenkins, Maven, and Gradle, reducing deployment time by 40% and enabling faster release cycles.',
      'Managed version control workflows across Git, GitHub, GitLab, and Bitbucket, implementing branching strategies and code review processes.',
      'Conducted thorough code reviews for team members, providing constructive feedback and ensuring adherence to coding standards and best practices.',
      'Resolved critical production issues through systematic debugging, log analysis, and root cause identification, minimizing system downtime.',
    ],
    technologies: ['Java', 'Spring Boot', 'Apache Kafka', 'AWS', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'Jenkins'],
  },
  {
    id: 3,
    company: 'Globallogic India Pvt Ltd',
    role: 'Associate Consultant',
    duration: 'Oct 2013 - Aug 2018',
    location: 'Nagpur, India',
    description: 'Started career as a software developer and progressed to Associate Consultant, working on diverse projects across multiple technology stacks.',
    highlights: [
      'Developed enterprise applications using Java/J2EE technologies including JDBC, JSP, Servlets, multithreading, and Collections framework.',
      'Designed and implemented RESTful and SOAP web services, enabling seamless integration with external systems and third-party applications.',
      'Integrated payment gateway solutions including PayPal, Braintree, and Cardinal Commerce, as well as ERP systems (SAP, Ariba, Oracle Cloud, QuickBooks).',
      'Maintained high code quality standards through static code analysis using SonarLint and SonarQube, consistently reducing technical debt.',
      'Developed comprehensive test automation suites using Mockito, TestNG, Selenium, and TOSCA frameworks, achieving 85%+ code coverage.',
      'Implemented code coverage monitoring using CodeScan and EMMA plugins, ensuring consistent quality metrics across releases.',
      'Pioneered voice-based AI application development using AWS Alexa Skills, Google Assistant, and IBM Watson, delivering innovative user experiences.',
      'Built real-time analytics dashboards using Grafana and AWS CloudWatch Insights, providing stakeholders with actionable business intelligence.',
      'Implemented centralized logging solutions using Log4j, SLF4J, Logback, and ELK stack for enhanced monitoring and troubleshooting capabilities.',
      'Optimized application performance through systematic profiling, thread dump analysis, and SQL query tuning, achieving 30% improvement in response times.',
      'Developed custom migration tools and utility scripts to facilitate seamless data migration and system upgrades.',
      'Administered J2EE application servers (Apache Tomcat, JBoss), performing configuration optimization and performance tuning.',
      'Conducted thorough Root Cause Analysis (RCA) for production incidents, communicating findings and remediation plans to stakeholders.',
    ],
    technologies: ['Java', 'J2EE', 'Spring MVC', 'Hibernate', 'Oracle', 'MySQL', 'JUnit', 'Selenium'],
  },
];

// SAP Logo Component - Uses official SAP logo file
function SAPLogo() {
  return (
    <img
      src="/images/logos/SAP_R_grad_scrn.svg"
      alt="SAP Logo"
      className="w-full h-full object-contain"
    />
  );
}

// GlobalLogic Logo Component - Uses official GlobalLogic logo file
function GlobalLogicLogo() {
  return (
    <img
      src="/images/logos/globallogic-logo.png"
      alt="GlobalLogic Logo"
      className="w-full h-full object-contain dark:invert"
    />
  );
}

// Expandable Card Component
function ExperienceCard({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 animate-[slideUp_0.5s_ease-out] overflow-hidden"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Header - Always Visible */}
      <div className="p-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-start gap-5 mb-3">
              {/* Company Logo */}
              <div className="flex-shrink-0 w-24 h-16 bg-white dark:bg-gray-700 rounded-xl flex items-center justify-center shadow-md overflow-hidden p-2">
                {exp.company === 'SAP Ariba Inc' ? (
                  <SAPLogo />
                ) : (
                  <GlobalLogicLogo />
                )}
              </div>
              <div>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white">
                  {exp.role}
                </h3>
                <div className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-1">
                  {exp.company}
                </div>
                <div className="flex flex-wrap gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {exp.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {exp.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          {exp.description}
        </p>

        {/* Technologies */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {exp.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-sm bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Expand/Collapse Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors group"
        >
          <span>{isExpanded ? 'Hide Details' : 'View Responsibilities'}</span>
          <svg
            className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            ({exp.highlights.length} items)
          </span>
        </button>
      </div>

      {/* Expandable Content */}
      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${
          isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-8 pb-8 border-t border-gray-200 dark:border-gray-700 pt-6 bg-white/50 dark:bg-gray-900/50">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Key Responsibilities & Achievements
          </h4>
          <ul className="space-y-3">
            {exp.highlights.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-gray-700 dark:text-gray-300 animate-[fadeIn_0.3s_ease-out]"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm leading-relaxed">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            12+ years of progressive software engineering experience across leading technology companies
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.id} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
