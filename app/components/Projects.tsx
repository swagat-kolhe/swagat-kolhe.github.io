'use client';

const projects = [
  {
    id: 1,
    title: 'PROJECT_001',
    name: 'Full-Stack Application',
    description: 'Comprehensive web application built with Next.js and TypeScript. Features real-time updates and cloud deployment.',
    tags: ['NEXT.JS', 'TYPESCRIPT', 'TAILWIND'],
    year: '2024',
  },
  {
    id: 2,
    title: 'PROJECT_002',
    name: 'Cloud Architecture',
    description: 'Microservices architecture with automated deployment pipelines. Scalable and maintainable infrastructure.',
    tags: ['AWS', 'DOCKER', 'KUBERNETES'],
    year: '2024',
  },
  {
    id: 3,
    title: 'PROJECT_003',
    name: 'Data Processing Platform',
    description: 'Real-time data processing handling millions of events per second. High-performance distributed system.',
    tags: ['REACT', 'NODE.JS', 'POSTGRESQL'],
    year: '2023',
  },
  {
    id: 4,
    title: 'PROJECT_004',
    name: 'Progressive Web App',
    description: 'Mobile-first application with offline capabilities. Service workers and local storage implementation.',
    tags: ['PWA', 'REACT', 'FIREBASE'],
    year: '2023',
  },
];

export function Projects() {
  return (
    <section id="work" className="py-20 px-6 bg-white dark:bg-black border-b-4 border-black dark:border-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 border-b-8 border-black dark:border-white pb-8">
          <h2 className="font-[family-name:var(--font-display)] font-black text-5xl md:text-7xl uppercase tracking-tighter">
            SELECTED
            <br />
            WORK
          </h2>
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em] mt-4">
            2023—2024 // SOFTWARE ENGINEERING
          </p>
        </div>

        {/* Projects Grid - Asymmetric */}
        <div className="space-y-0">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="border-b-4 border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black cursor-pointer group"
            >
              <div className="py-12 px-8 grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Project Number */}
                <div className="md:col-span-2">
                  <span className="font-[family-name:var(--font-mono)] text-6xl md:text-8xl font-black opacity-20 group-hover:opacity-100">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Project Info */}
                <div className="md:col-span-7">
                  <h3 className="font-[family-name:var(--font-display)] font-black text-3xl md:text-4xl mb-4 uppercase tracking-tight">
                    {project.name}
                  </h3>
                  <p className="font-[family-name:var(--font-body)] text-lg mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-0">
                    {project.tags.map((tag, i) => (
                      <span
                        key={tag}
                        className={`font-[family-name:var(--font-mono)] text-xs px-4 py-2 border-2 ${
                          i > 0 ? 'border-l-0' : ''
                        } border-black dark:border-white group-hover:border-white dark:group-hover:border-black`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Year & Arrow */}
                <div className="md:col-span-3 flex md:flex-col justify-between md:justify-start items-start md:items-end gap-4">
                  <span className="font-[family-name:var(--font-mono)] text-2xl font-black">
                    {project.year}
                  </span>
                  <div className="font-[family-name:var(--font-mono)] text-4xl">→</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-16 p-8 border-4 border-black dark:border-white">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em]">
            * MORE PROJECTS AVAILABLE UPON REQUEST
          </p>
        </div>
      </div>
    </section>
  );
}
