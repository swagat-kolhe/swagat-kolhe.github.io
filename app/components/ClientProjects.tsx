'use client';

const domainProjects = [
  {
    id: 1,
    domain: 'Enterprise Procurement',
    subtitle: 'SAP Ariba & Supply Chain',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    description: 'Building enterprise-grade procurement and supply chain solutions at SAP, enabling digital transformation for global organizations.',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50 dark:bg-blue-950/20',
    borderColor: 'border-blue-200 dark:border-blue-800',
    iconBg: 'bg-blue-100 dark:bg-blue-900/50',
    iconColor: 'text-blue-600 dark:text-blue-400',
    projects: [
      'Led development of critical SAP Ariba procurement platform features',
      'Architected RESTful APIs and GraphQL services for enterprise solutions',
      'Designed cloud-native applications on AWS with Kubernetes orchestration',
      'Implemented microservices architecture for scalable procurement workflows',
      'Built integration layers connecting procurement with ERP systems',
      'Developed real-time analytics for spend management and compliance',
    ],
    technologies: ['Java', 'Spring Boot', 'SAP BTP', 'SAP HANA', 'SAP CAP', 'Fiori UI5', 'Kubernetes', 'AWS', 'GraphQL'],
  },
  {
    id: 2,
    domain: 'Telecommunications',
    subtitle: 'Network & Customer Solutions',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
      </svg>
    ),
    description: 'Delivered enterprise solutions for major telecom providers, enabling digital transformation and customer experience improvements.',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50 dark:bg-purple-950/20',
    borderColor: 'border-purple-200 dark:border-purple-800',
    iconBg: 'bg-purple-100 dark:bg-purple-900/50',
    iconColor: 'text-purple-600 dark:text-purple-400',
    projects: [
      'Developed enterprise-grade microservices for customer management platforms',
      'Built real-time data processing pipelines using Apache Kafka',
      'Led development of billing and invoicing system modernization',
      'Created automated testing frameworks for quality assurance',
      'Implemented RESTful APIs for mobile application integration',
      'Designed scalable cloud architecture on AWS for high-traffic applications',
    ],
    technologies: ['Java', 'Spring Boot', 'Kafka', 'AWS', 'Microservices', 'React', 'Angular', 'Oracle'],
  },
  {
    id: 3,
    domain: 'Automotive',
    subtitle: 'Connected Vehicles & Manufacturing',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
    description: 'Built connected vehicle solutions and digital platforms for leading automotive manufacturers.',
    color: 'from-red-500 to-red-600',
    bgColor: 'bg-red-50 dark:bg-red-950/20',
    borderColor: 'border-red-200 dark:border-red-800',
    iconBg: 'bg-red-100 dark:bg-red-900/50',
    iconColor: 'text-red-600 dark:text-red-400',
    projects: [
      'Developed vehicle telematics data processing systems',
      'Built dealer management portal for inventory and sales tracking',
      'Architected supply chain management system for parts tracking',
      'Implemented secure APIs for connected car services',
      'Developed quality assurance automation tools for manufacturing',
      'Created reporting dashboards for business analytics',
    ],
    technologies: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'PostgreSQL', 'Docker', 'React Native', 'CI/CD'],
  },
  {
    id: 4,
    domain: 'BFSI',
    subtitle: 'Banking, Financial Services & Insurance',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
      </svg>
    ),
    description: 'Delivered secure, compliant financial solutions enabling digital banking and insurance transformation.',
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/20',
    borderColor: 'border-emerald-200 dark:border-emerald-800',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/50',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    projects: [
      'Built secure transaction processing systems with high availability',
      'Developed regulatory compliance and reporting platforms',
      'Implemented fraud detection and risk management solutions',
      'Created customer onboarding and KYC verification workflows',
      'Designed APIs for third-party payment integrations',
      'Built real-time analytics dashboards for financial metrics',
    ],
    technologies: ['Java', 'Spring Boot', 'Microservices', 'Kafka', 'Redis', 'MongoDB', 'AWS', 'Security'],
  },
];

export function ClientProjects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white mb-4">
            Domain Expertise
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Delivered enterprise solutions across multiple industries for Fortune 500 companies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {domainProjects.map((domain, index) => (
            <div
              key={domain.id}
              className={`${domain.bgColor} rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border ${domain.borderColor} animate-[slideUp_0.5s_ease-out]`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Header with Icon and Domain Info */}
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-16 h-16 ${domain.iconBg} rounded-xl flex items-center justify-center shadow-md ${domain.iconColor}`}>
                  {domain.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white">
                    {domain.domain}
                  </h3>
                  {domain.subtitle && (
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {domain.subtitle}
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
                {domain.description}
              </p>

              {/* Project Highlights */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Key Deliverables
                </h4>
                <ul className="space-y-2">
                  {domain.projects.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700 dark:text-gray-300 text-sm">
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {domain.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 text-white text-center shadow-xl">
          <h3 className="text-2xl font-[family-name:var(--font-heading)] font-bold mb-6">
            Industry Impact
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-4xl font-bold mb-1">4</div>
              <div className="text-blue-100 text-sm">Industry Domains</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-1">10+</div>
              <div className="text-blue-100 text-sm">Enterprise Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-1">20+</div>
              <div className="text-blue-100 text-sm">Major Projects</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-1">12+</div>
              <div className="text-blue-100 text-sm">Years of Delivery</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
