"use client";

import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaGitAlt,
  FaAws,
  FaApple,
} from "react-icons/fa";
import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiRemix,
  SiJavascript,
  SiPhp,
  SiSharp,
  SiSwift,
  SiHtml5,
  SiCss3,
  SiExpress,
  SiJest,
  SiFigma,
  SiJira,
  SiXcode,
} from "react-icons/si";

export default function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "JavaScript (ES6+)", icon: <SiJavascript className="text-yellow-500" /> },
        { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
        { name: "PHP", icon: <SiPhp className="text-purple-500" /> },
        { name: "C#", icon: <SiSharp className="text-purple-600" /> },
        { name: "Swift", icon: <SiSwift className="text-orange-500" /> },
      ],
    },
    {
      title: "Frontend & Frameworks",
      skills: [
        { name: "React", icon: <FaReact className="text-blue-500" /> },
        { name: "Remix", icon: <SiRemix className="text-black dark:text-white" /> },
        { name: "Next.js", icon: <SiNextdotjs className="text-black dark:text-white" /> },
        { name: "HTML5/CSS3", icon: <SiHtml5 className="text-orange-600" /> },
        { name: "Responsive Design", icon: <SiCss3 className="text-blue-600" /> },
      ],
    },
    {
      title: "Backend & Databases",
      skills: [
        { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
        { name: "Express", icon: <SiExpress className="text-gray-700 dark:text-gray-300" /> },
        { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-700" /> },
        { name: "Firebase", icon: <SiFirebase className="text-yellow-500" /> },
        { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
      ],
    },
    {
      title: "DevOps & Tools",
      skills: [
        { name: "Git/GitHub", icon: <FaGitAlt className="text-orange-600" /> },
        { name: "AWS (EC2, S3)", icon: <FaAws className="text-orange-500" /> },
        { name: "Fly.io", icon: <FaDocker className="text-blue-500" /> },
        { name: "JIRA", icon: <SiJira className="text-blue-600" /> },
        { name: "Figma", icon: <SiFigma className="text-purple-500" /> },
        { name: "Xcode", icon: <SiXcode className="text-blue-500" /> },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-gray-900 rounded-lg p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-transparent hover:border-primary-500/50 relative overflow-hidden"
            >
              {/* Animated background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center relative z-10">
                {category.title}
              </h3>
              <div className="space-y-4 relative z-10">
                {category.skills.map((skill, skillIdx) => (
                  <div
                    key={skillIdx}
                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-primary-50 dark:hover:bg-gray-800 transition-all duration-200 transform hover:scale-105 hover:translate-x-2 cursor-pointer"
                  >
                    <div className="text-3xl flex-shrink-0">{skill.icon}</div>
                    <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Experienced with agile methodologies, version control, and continuous integration/deployment
          </p>
        </div>
      </div>
    </section>
  );
}
