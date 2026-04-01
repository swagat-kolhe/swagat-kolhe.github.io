'use client';

const skillCategories = [
  {
    category: 'Backend Development',
    icon: '⚙️',
    skills: [
      { name: 'Java / J2EE', level: 98 },
      { name: 'Spring Boot / Spring MVC', level: 98 },
      { name: 'Microservices Architecture', level: 95 },
      { name: 'RESTful APIs / API Design', level: 98 },
      { name: 'GraphQL', level: 88 },
      { name: 'Hibernate / JPA', level: 95 },
      { name: 'Apache Kafka / Event Streaming', level: 92 },
      { name: 'Node.js / Express', level: 82 },
    ],
  },
  {
    category: 'SAP Technologies',
    icon: '🔷',
    skills: [
      { name: 'SAP BTP (Business Technology Platform)', level: 90 },
      { name: 'SAP HANA', level: 88 },
      { name: 'SAP CAP (Cloud Application Programming)', level: 92 },
      { name: 'SAP Fiori / UI5', level: 85 },
      { name: 'SAP Ariba', level: 95 },
      { name: 'SAP Integration Suite', level: 85 },
    ],
  },
  {
    category: 'AI & Machine Learning',
    icon: '🤖',
    skills: [
      { name: 'Python', level: 75 },
      { name: 'LangChain / LlamaIndex', level: 70 },
      { name: 'OpenAI API / GPT Models', level: 78 },
      { name: 'RAG (Retrieval Augmented Generation)', level: 72 },
      { name: 'Prompt Engineering', level: 80 },
      { name: 'Vector Databases (Pinecone, ChromaDB)', level: 68 },
      { name: 'TensorFlow / PyTorch', level: 60 },
      { name: 'NLP / Text Processing', level: 70 },
    ],
  },
  {
    category: 'Frontend Development',
    icon: '💻',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'Angular', level: 82 },
      { name: 'JavaScript / TypeScript', level: 88 },
      { name: 'HTML5 / CSS3', level: 90 },
      { name: 'Redux / State Management', level: 82 },
      { name: 'Next.js', level: 80 },
    ],
  },
  {
    category: 'Cloud & DevOps',
    icon: '☁️',
    skills: [
      { name: 'AWS (EC2, S3, Lambda, RDS)', level: 90 },
      { name: 'Docker', level: 88 },
      { name: 'Kubernetes', level: 85 },
      { name: 'Jenkins / CI/CD', level: 90 },
      { name: 'Git / GitHub / GitLab', level: 95 },
      { name: 'Terraform', level: 78 },
    ],
  },
  {
    category: 'Databases & Tools',
    icon: '🗄️',
    skills: [
      { name: 'PostgreSQL', level: 90 },
      { name: 'MongoDB', level: 85 },
      { name: 'Oracle Database', level: 88 },
      { name: 'MySQL', level: 90 },
      { name: 'Redis', level: 85 },
      { name: 'Elasticsearch', level: 80 },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-950 dark:to-blue-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white mb-4">
            Technical Expertise
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            12+ years of expertise in backend development, enterprise architecture, SAP technologies, and emerging AI/ML capabilities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.category}
              className={`bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-800 animate-[scaleIn_0.5s_ease-out] ${
                category.category === 'AI & Machine Learning'
                  ? 'ring-2 ring-purple-500/50 dark:ring-purple-400/50'
                  : category.category === 'SAP Technologies'
                  ? 'ring-2 ring-blue-500/50 dark:ring-blue-400/50'
                  : category.category === 'Backend Development'
                  ? 'ring-2 ring-emerald-500/50 dark:ring-emerald-400/50 md:col-span-2 lg:col-span-1'
                  : ''
              }`}
              style={{ animationDelay: `${catIndex * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-xl font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white">
                  {category.category}
                </h3>
                {category.category === 'AI & Machine Learning' && (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full">
                    LEARNING
                  </span>
                )}
                {category.category === 'SAP Technologies' && (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full">
                    CORE
                  </span>
                )}
                {category.category === 'Backend Development' && (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full">
                    PRIMARY
                  </span>
                )}
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {skill.name}
                      </span>
                      <span className={`text-sm font-semibold ${
                        category.category === 'AI & Machine Learning'
                          ? 'text-purple-600 dark:text-purple-400'
                          : category.category === 'SAP Technologies'
                          ? 'text-blue-600 dark:text-blue-400'
                          : category.category === 'Backend Development'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-blue-600 dark:text-blue-400'
                      }`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out animate-[slideInLeft_0.8s_ease-out] ${
                          category.category === 'AI & Machine Learning'
                            ? 'bg-gradient-to-r from-purple-600 to-pink-500'
                            : category.category === 'SAP Technologies'
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-400'
                            : category.category === 'Backend Development'
                            ? 'bg-gradient-to-r from-emerald-600 to-teal-400'
                            : 'bg-gradient-to-r from-blue-600 to-cyan-500'
                        }`}
                        style={{
                          width: `${skill.level}%`,
                          animationDelay: `${(catIndex * 0.1) + (skillIndex * 0.05)}s`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Competencies */}
        <div className="mt-12 bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-800">
          <h3 className="text-xl font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white mb-6 text-center">
            Additional Competencies & Methodologies
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Agile / Scrum',
              'System Design',
              'Design Patterns',
              'Microservices',
              'Event-Driven Architecture',
              'Code Review',
              'Performance Tuning',
              'API Design',
              'Technical Documentation',
              'Test-Driven Development',
              'Unit Testing (JUnit)',
              'Integration Testing',
              'Team Leadership',
              'Mentoring',
              'AI Agent Development',
              'LLM Fine-tuning',
              'MLOps',
            ].map((competency) => (
              <span
                key={competency}
                className={`px-4 py-2 rounded-xl font-medium text-sm hover:scale-105 transition-transform duration-200 cursor-default ${
                  ['AI Agent Development', 'LLM Fine-tuning', 'MLOps'].includes(competency)
                    ? 'bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-800 dark:text-purple-200'
                    : 'bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30 text-gray-800 dark:text-gray-200'
                }`}
              >
                {competency}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
