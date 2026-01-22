export default function Education() {
  const education = [
    {
      school: "Humber College",
      degree: "Post Graduate Certificate in Web Development",
      period: "Jan. 2025 – Dec 2025",
      location: "Etobicoke, Ontario",
    },
    {
      school: "George Brown College",
      degree: "Post Graduate Certificate in Mobile Application Development",
      period: "Jan. 2024 – Dec 2024",
      location: "Toronto, Ontario",
    },
    {
      school: "Maharshi Dayanand University",
      degree: "Bachelor of Technology in Computer Science",
      period: "Jul. 2019 – May 2023",
      location: "India",
    },
  ];

  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 animate-fade-in-up">
            Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8 max-w-4xl mx-auto">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-l-4 border-primary-600 group"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-2">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {edu.school}
                  </h3>
                  <p className="text-lg text-gray-700 dark:text-gray-300 mt-1">
                    {edu.degree}
                  </p>
                </div>
                <div className="text-left md:text-right">
                  <span className="inline-block text-primary-600 dark:text-primary-400 font-semibold bg-primary-100 dark:bg-primary-900/30 px-4 py-1 rounded-full text-sm">
                    {edu.period}
                  </span>
                  <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
                    {edu.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
