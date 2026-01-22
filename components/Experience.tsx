export default function Experience() {
  const experiences = [
    {
      title: "Software Engineer Intern",
      company: "Lodestone",
      period: "Sep 2025 - Present",
      description:
        "Developing and deploying production features for a product management platform using modern web technologies. Working in an agile environment with cross-functional teams.",
      achievements: [
        "Developed production features using JavaScript/TypeScript, Remix, React, and PostgreSQL",
        "Built a Custom Prioritization Calculator and dynamic CSV export system, improving analytics workflows and reporting efficiency",
        "Refactored existing features and supported database and code migrations, resolving merge conflicts during branch transitions",
        "Collaborated with tech leads and designers to improve UI/UX, data flow, and application stability",
        "Worked on code reviews, third-party integrations (Jira and Fireflies), and test-driven development",
        "Contributed to third-party integrations including Jira and Fireflies, improving data synchronization and configuration reliability",
        "Implemented and extended adapter-based designs to enable flexible integrations and future scalability",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Work Experience
          </h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
        </div>

        <div className="relative">
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative group">
                <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 max-w-4xl mx-auto transform hover:-translate-y-2 border-l-4 border-primary-600 hover:border-purple-600">
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-purple-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur"></div>
                  <span className="inline-block text-primary-600 dark:text-primary-400 font-semibold text-lg bg-primary-100 dark:bg-primary-900/30 px-4 py-1 rounded-full animate-pulse-subtle">
                    {exp.period}
                  </span>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-2 mb-1">
                    {exp.title}
                  </h3>
                  <h4 className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                    {exp.company}
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 text-lg">
                    {exp.description}
                  </p>
                  <div className="space-y-3">
                    <h5 className="font-semibold text-gray-900 dark:text-white text-lg">Key Achievements:</h5>
                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, achIdx) => (
                        <li
                          key={achIdx}
                          className="text-gray-600 dark:text-gray-400 flex items-start"
                        >
                          <span className="text-primary-600 mr-3 mt-1 text-xl">•</span>
                          <span className="flex-1">{achievement}</span>
                        </li>
                      ))}
                    </ul>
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
