"use client";

export default function GitHubContributions() {
  return (
    <section id="github" className="py-20 bg-gray-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4 animate-fade-in-up">
            GitHub Activity
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8">
          {/* Contribution Calendar */}
          <div className="bg-gray-900 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-6">
              Contribution Activity
            </h3>
            <div className="flex justify-center overflow-x-auto bg-gray-950 p-4 rounded-lg">
              <img
                src="https://ghchart.rshah.org/39d353/Shokeent"
                alt="GitHub Contribution Calendar"
                className="rounded-lg max-w-full w-full"
                style={{ filter: 'invert(0.9) hue-rotate(180deg)' }}
              />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* GitHub Stats */}
            <div className="bg-gray-900 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-6">
                GitHub Stats
              </h3>
              <div className="flex justify-center">
                <img
                  src="https://github-readme-stats.vercel.app/api?username=Shokeent&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0d1117&title_color=0ea5e9&icon_color=a855f7&text_color=ffffff&border_radius=8"
                  alt="GitHub Stats"
                  className="rounded-lg w-full max-w-md"
                />
              </div>
            </div>

            {/* Top Languages */}
            <div className="bg-gray-900 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-6">
                Most Used Languages
              </h3>
              <div className="flex justify-center">
                <img
                  src="https://github-readme-stats.vercel.app/api/top-langs/?username=Shokeent&layout=compact&theme=tokyonight&hide_border=true&bg_color=0d1117&title_color=0ea5e9&text_color=ffffff&border_radius=8&langs_count=6"
                  alt="Top Languages"
                  className="rounded-lg w-full max-w-md"
                />
              </div>
            </div>
          </div>

          {/* View Profile Button */}
          <div className="text-center">
            <a
              href="https://github.com/Shokeent"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg hover:from-primary-700 hover:to-purple-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              View Full GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
