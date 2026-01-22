"use client";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      title: "Ontario Parks Web Application",
      description:
        "Designed and built a production-style, responsive web application using React and Google Maps API to help users discover Ontario provincial parks. Implemented filtering, geolocation-based search, and interactive map views with accessibility best practices.",
      technologies: ["React", "Google Maps API", "JavaScript", "Responsive Design"],
      github: "https://github.com/Shokeent",
      demo: "#",
      image: "gradient-1",
    },
    {
      title: "BrickMMO Stats - Analytics Dashboard",
      description:
        "Built an analytics dashboard using PHP and MySQL to track and visualize website engagement metrics via an admin panel. Implemented custom tracking scripts to collect, process, and present analytics data in near real-time.",
      technologies: ["PHP", "MySQL", "JavaScript", "Analytics"],
      github: "https://github.com/Shokeent",
      demo: "#",
      image: "gradient-2",
    },
    {
      title: "Custom Prioritization Calculator",
      description:
        "Developed a custom prioritization calculator for Lodestone's product management platform, improving analytics workflows and reporting efficiency with dynamic CSV export system.",
      technologies: ["TypeScript", "React", "PostgreSQL", "Remix"],
      github: "#",
      demo: "#",
      image: "gradient-3",
    },
    {
      title: "Database Migration System",
      description:
        "Refactored existing features and supported database and code migrations at Lodestone, resolving merge conflicts during branch transitions and ensuring data integrity.",
      technologies: ["PostgreSQL", "TypeScript", "Remix", "Version Control"],
      github: "#",
      demo: "#",
      image: "gradient-4",
    },
  ];

  const gradients = {
    "gradient-1": "from-blue-400 to-purple-600",
    "gradient-2": "from-green-400 to-blue-600",
    "gradient-3": "from-pink-400 to-red-600",
    "gradient-4": "from-yellow-400 to-orange-600",
  };

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-[1.02]"
            >
              <div
                className={`h-48 bg-gradient-to-br ${
                  gradients[project.image as keyof typeof gradients]
                } flex items-center justify-center relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <p className="text-white text-xl font-bold z-10 transform group-hover:scale-110 transition-transform duration-500">Project Image</p>
                {/* Animated corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/20 transform translate-x-10 -translate-y-10 rotate-45 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    <FaGithub className="mr-2 transition-transform group-hover/link:rotate-12" />
                    <span className="relative">
                      Code
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover/link:w-full transition-all duration-300"></span>
                    </span>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    <FaExternalLinkAlt className="mr-2 transition-transform group-hover/link:-translate-y-1" />
                    <span className="relative">
                      Demo
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover/link:w-full transition-all duration-300"></span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
