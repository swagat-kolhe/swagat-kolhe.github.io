'use client';

const certifications = [
  {
    id: 1,
    title: 'AWS Certified Solutions Architect - Associate',
    issuer: 'Amazon Web Services',
    year: '2022',
    category: 'Cloud',
    icon: '☁️',
    credentialId: 'AWS-SAA',
  },
  {
    id: 2,
    title: 'Sun Certified Java Programmer (SCJP)',
    issuer: 'Sun Microsystems / Oracle',
    year: '2013',
    category: 'Development',
    icon: '☕',
    credentialId: 'SCJP',
  },
];

const education = [
  {
    id: 1,
    degree: 'Post Graduate Diploma in Advanced Computing',
    institution: 'Institute of Advanced Computing & Software Development',
    location: 'Pune, India',
    year: '2012 - 2013',
    icon: '🎓',
  },
  {
    id: 2,
    degree: 'Bachelor of Engineering (B.E.) - Computer Science',
    institution: 'G.H. Raisoni College of Engineering',
    location: 'Nagpur, India',
    year: '2009 - 2012',
    icon: '🎓',
  },
  {
    id: 3,
    degree: 'Diploma in Computer Technology',
    institution: 'G.H. Raisoni Polytechnic College',
    location: 'Nagpur, India',
    year: '2006 - 2009',
    icon: '📜',
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white mb-4">
            Certifications & Education
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Professional certifications and academic background demonstrating expertise in software engineering
          </p>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white mb-8 text-center">
            Professional Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <div
                key={cert.id}
                className="group bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-blue-950/30 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 animate-[scaleIn_0.5s_ease-out]"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{cert.icon}</span>
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      cert.category === 'Cloud'
                        ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300'
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                    }`}
                  >
                    {cert.category}
                  </span>
                </div>

                <h3 className="text-lg font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {cert.title}
                </h3>

                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">{cert.issuer}</span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {cert.year}
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400 font-medium">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Verified Credential
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div>
          <h3 className="text-2xl font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white mb-8 text-center">
            Education
          </h3>
          <div className="space-y-6 max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <div
                key={edu.id}
                className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-blue-950/30 rounded-2xl p-6 shadow-lg border border-blue-200 dark:border-blue-900 animate-[slideUp_0.5s_ease-out]"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl">
                    {edu.icon}
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h4 className="text-xl font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white mb-1">
                      {edu.degree}
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 mb-1">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">
                      {edu.location} • {edu.year}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
