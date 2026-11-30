
function Projects() {
  const projects = [
    {
      title: 'Sticky Notes App',
      description:
        'A responsive note-taking application that allows users to create, edit, delete and customize notes with different colors.',
      features: [
        'Create, edit and delete notes',
        'API integration with MockAPI',
        'Custom note colors',
        'Responsive layout',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'MockAPI'],
      demoUrl: 'https://devtbest.github.io/Sticky-notes-app/',
      githubUrl: 'https://github.com/devtbest/Sticky-notes-app',
    },
    {
      title: 'Task Management Dashboard',
      description:
        'A task management dashboard designed to help users organize tasks, track progress and manage priorities.',
      features: [
        'Create, edit and delete tasks',
        'Task priority management',
        'Filter and sort tasks',
        'Persistent data with localStorage',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
      demoUrl: 'https://devtbest.github.io/Task-Management-Dashboard/',
      githubUrl: 'https://github.com/devtbest/Task-Management-Dashboard',
    },
  ]

  return (
    <section id="projects" className="py-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="text-blue-400 text-sm font-medium mb-3">
            WHAT I'VE BUILT
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Featured Projects
            <span className="text-blue-500">.</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl leading-relaxed">
            A collection of projects I've built to apply my
            knowledge, strengthen my problem-solving skills
            and gain practical development experience.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-blue-400/40 transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10"
            >

              <div className="flex items-center justify-between mb-6">
                <span className="text-blue-400 text-sm font-medium">
                  PROJECT 0{index + 1}
                </span>

                <span className="text-gray-400 text-sm">
                  2026
                </span>
              </div>

              <h3 className="text-2xl font-semibold mb-3 group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-sm font-medium mb-3">
                  Key Features
                </h4>

                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-gray-400 text-sm flex items-start gap-2"
                    >
                      <span className="text-blue-400">⇨</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="flex flex-wrap gap-4">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Live Demo ↗
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects
