export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,0,0,0.15) 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 animate-fade-in-up">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="group">
            <div className="w-full h-96 bg-gradient-to-br from-primary-400 via-purple-500 to-primary-600 rounded-lg shadow-2xl flex items-center justify-center transform transition-all duration-500 hover:scale-105 hover:rotate-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
              <p className="text-white text-xl font-medium z-10">Your Photo Here</p>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-white opacity-20 rounded-full animate-ping"></div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300 animate-fade-in-up animation-delay-200">
              Full-Stack Software Developer with hands-on experience delivering production-ready web applications using React, Remix, Node.js, PostgreSQL, and RESTful APIs.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 animate-fade-in-up animation-delay-400">
              Experienced in building responsive user interfaces, designing backend workflows, integrating third-party services, and collaborating in Agile/Scrum environments.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 animate-fade-in-up animation-delay-600">
              Strong focus on code quality, scalability, and maintainable software architecture. Passionate about solving complex problems and delivering exceptional user experiences.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center p-4 bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg animate-fade-in-up animation-delay-800">
                <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600 mb-2">
                  2+
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Years Experience
                </p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg animate-fade-in-up animation-delay-1000">
                <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
                  10+
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Technologies Mastered
                </p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-700 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg animate-fade-in-up animation-delay-1200">
                <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-2">
                  5+
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Projects Delivered
                </p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg animate-fade-in-up animation-delay-1400">
                <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 mb-2">
                  Toronto
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Based In
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
