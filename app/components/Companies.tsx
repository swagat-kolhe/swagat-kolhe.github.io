'use client';

import Image from 'next/image';

const companies = [
  {
    name: 'SAP Ariba Inc',
    description: 'Enterprise Procurement Solutions',
    period: '2023 - Present',
    location: 'Plano, TX',
  },
  {
    name: 'Globallogic (Hitachi Group)',
    description: 'Digital Engineering Services',
    period: '2013 - 2023',
    location: 'USA & India',
  },
];

export function Companies() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-2xl font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white mb-2">
            Trusted By Industry Leaders
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Building solutions at world-class technology companies
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {companies.map((company, index) => (
            <div
              key={company.name}
              className="group flex flex-col items-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700 animate-[fadeIn_0.5s_ease-out] min-w-[300px]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-full h-20 flex items-center justify-center mb-6">
                {company.name === 'SAP Ariba Inc' ? (
                  <Image
                    src="/images/logos/SAP_R_grad_scrn.svg"
                    alt="SAP Logo"
                    width={160}
                    height={80}
                    className="object-contain max-h-16"
                    priority
                  />
                ) : (
                  <Image
                    src="/images/logos/globallogic-logo.png"
                    alt="GlobalLogic Logo"
                    width={180}
                    height={50}
                    className="object-contain max-h-14 dark:invert"
                    priority
                  />
                )}
              </div>
              <div className="text-center">
                <div className="font-semibold text-gray-900 dark:text-white text-lg">
                  {company.name}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {company.period}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
