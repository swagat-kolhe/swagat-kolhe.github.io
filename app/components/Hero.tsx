'use client';

import Image from 'next/image';

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-900 dark:to-blue-950 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232563eb' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Profile Image */}
          <div className="animate-[fadeIn_0.8s_ease-out] flex-shrink-0">
            <div className="relative">
              <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
                <Image
                  src="/images/profile-pic.jpeg"
                  alt="Swagat Kolhe"
                  width={288}
                  height={288}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              {/* Decorative Ring */}
              <div className="absolute -inset-2 rounded-full border-2 border-blue-600/30 dark:border-blue-400/30 animate-pulse" />
              <div className="absolute -inset-4 rounded-full border border-blue-600/10 dark:border-blue-400/10" />
            </div>
          </div>

          {/* Content */}
          <div className="text-center lg:text-left flex-1">
            <div className="animate-[fadeIn_0.8s_ease-out]">
              <div className="inline-block mb-6 px-6 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                <span className="text-blue-600 dark:text-blue-400 font-medium text-sm">
                  Technical Lead • 12+ Years Experience • Frisco, TX
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-[family-name:var(--font-heading)] font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                Swagat Kolhe
              </h1>

              <div className="text-2xl sm:text-3xl lg:text-4xl font-[family-name:var(--font-heading)] font-semibold mb-8">
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Lead Full Stack Engineer
                </span>
                <span className="text-gray-600 dark:text-gray-400"> & </span>
                <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  Architect
                </span>
              </div>

              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl leading-relaxed animate-[slideUp_0.8s_ease-out_0.2s_both]">
                Specialized in microservices architecture, cloud-native development, AI/ML solutions, and enterprise systems.
                Building scalable systems at <strong className="text-blue-600 dark:text-blue-400">SAP Ariba Inc</strong> in Plano, Texas.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center animate-[slideUp_0.8s_ease-out_0.4s_both]">
                <a
                  href="#experience"
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl cursor-pointer"
                >
                  View Experience
                </a>
                <a
                  href="#contact"
                  className="px-8 py-4 border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white dark:hover:border-blue-600 font-medium rounded-xl transition-all duration-200 cursor-pointer"
                >
                  Get In Touch
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 animate-[fadeIn_1s_ease-out_0.6s_both]">
          <div className="text-center">
            <div className="text-4xl font-[family-name:var(--font-heading)] font-bold text-blue-600 dark:text-blue-400 mb-2">
              12+
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wide">
              Years Experience
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-[family-name:var(--font-heading)] font-bold text-cyan-600 dark:text-cyan-400 mb-2">
              AWS
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wide">
              Certified Architect
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-[family-name:var(--font-heading)] font-bold text-blue-600 dark:text-blue-400 mb-2">
              50+
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wide">
              Projects Delivered
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-[family-name:var(--font-heading)] font-bold text-cyan-600 dark:text-cyan-400 mb-2">
              3
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wide">
              Top Companies
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 animate-bounce">
          <svg
            className="w-6 h-6 mx-auto text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
