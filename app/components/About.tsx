const skills = [
  { category: 'FRONTEND', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { category: 'BACKEND', items: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB'] },
  { category: 'CLOUD_DEVOPS', items: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'] },
  { category: 'TOOLS_METHODS', items: ['Git', 'Agile', 'REST APIs', 'GraphQL'] },
];

export function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white dark:bg-black border-b-4 border-black dark:border-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="font-[family-name:var(--font-display)] font-black text-5xl md:text-7xl uppercase tracking-tighter border-b-8 border-black dark:border-white pb-8">
            ABOUT
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Philosophy - Left Column */}
          <div className="p-12 border-4 border-black dark:border-white lg:border-r-0">
            <div className="mb-8">
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em] border-2 border-black dark:border-white px-4 py-2 inline-block">
                PHILOSOPHY
              </span>
            </div>

            <div className="space-y-6 font-[family-name:var(--font-body)] text-lg leading-relaxed">
              <p className="border-l-8 border-black dark:border-white pl-6">
                <strong>Software engineering is about solving problems, not decorating solutions.</strong>
              </p>

              <p>
                I build systems that work. No unnecessary abstraction. No over-engineering.
                Clean code. Clear architecture. Brutal honesty about trade-offs.
              </p>

              <p>
                Every line of code should have a purpose. Every design decision should be
                justified. Form follows function. Always.
              </p>

              <p className="font-[family-name:var(--font-mono)] text-sm uppercase tracking-wider border-4 border-black dark:border-white p-4">
                "MAKE IT WORK. MAKE IT RIGHT. MAKE IT FAST."
              </p>
            </div>
          </div>

          {/* Skills - Right Column */}
          <div className="p-12 border-4 border-black dark:border-white lg:border-l-0">
            <div className="mb-8">
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em] border-2 border-black dark:border-white px-4 py-2 inline-block">
                TECHNICAL STACK
              </span>
            </div>

            <div className="space-y-8">
              {skills.map((skillGroup) => (
                <div key={skillGroup.category} className="border-b-2 border-black dark:border-white pb-6 last:border-b-0">
                  <h3 className="font-[family-name:var(--font-mono)] text-sm font-bold uppercase tracking-[0.2em] mb-4">
                    {skillGroup.category.replace('_', ' + ')}
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {skillGroup.items.map((skill) => (
                      <div
                        key={skill}
                        className="border-2 border-black dark:border-white p-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mt-16 p-12 border-4 border-black dark:border-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="font-[family-name:var(--font-display)] text-6xl font-black mb-2">5+</div>
              <div className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em]">
                YEARS EXPERIENCE
              </div>
            </div>
            <div>
              <div className="font-[family-name:var(--font-display)] text-6xl font-black mb-2">50+</div>
              <div className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em]">
                PROJECTS COMPLETED
              </div>
            </div>
            <div>
              <div className="font-[family-name:var(--font-display)] text-6xl font-black mb-2">100%</div>
              <div className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em]">
                COMMITMENT
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
