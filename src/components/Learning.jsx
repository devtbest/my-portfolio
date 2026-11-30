
function Learning() {
  const learningResources = [
    {
      name: 'Frontend Masters',
      description: 'Practical courses for improving frontend development skills.',
      url: 'https://frontendmasters.com/',
    },
    {
      name: 'Coursera',
      description: 'Structured courses for expanding technical knowledge.',
      url: 'https://www.coursera.org/',
    },
    {
      name: 'Udacity',
      description: 'Technical learning and software development courses.',
      url: 'https://www.udacity.com/',
    },
    {
      name: 'roadmap.sh',
      description: 'Developer roadmaps that help guide my learning journey.',
      url: 'https://roadmap.sh/',
    },
    {
      name: 'JavaScript.info',
      description: 'Detailed explanations of JavaScript concepts.',
      url: 'https://javascript.info/',
    },
    {
      name: 'MDN Web Docs',
      description: 'Comprehensive documentation for web technologies.',
      url: 'https://developer.mozilla.org/',
    },
    {
      name: 'Figma',
      description: 'Design tool for creating user interfaces and prototypes.',
      url: 'https://www.figma.com/',
    },
    {
      name: 'YouTube',
      description: 'Tutorials and educational content for web development.',
      url: 'https://www.youtube.com/',
    },
    {
      name: 'Stack Overflow',
      description: 'Community-driven Q&A for programming and development.',
      url: 'https://stackoverflow.com/',
    },
  ]

  return (
    <section id="learning" className="py-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Section heading */}
        <div className="mb-12">
          <p className="text-blue-400 text-sm font-medium mb-3">
            ALWAYS IMPROVING
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Learning & Development
            <span className="text-blue-500">.</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl leading-relaxed">
            I believe growth comes from continuous learning,
            practical experience and the willingness to explore
            new ideas.
          </p>
        </div>

        {/* Learning approach */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          <div className="bg-white/5 border border-white/10 rounded-2xl p-7">
            <h3 className="text-xl font-semibold mb-4">
              How I Learn
            </h3>

            <p className="text-gray-400 leading-relaxed mb-4">
              My learning approach combines structured courses,
              technical documentation and hands-on experimentation.
            </p>

            <p className="text-gray-400 leading-relaxed">
              I enjoy following guided projects, but I also challenge
              myself to understand concepts and build my own solutions
              independently.
            </p>
          </div>

          {/* Learning resources */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-7">
            <h3 className="text-xl font-semibold mb-5">
              Learning Resources
            </h3>

            <div className="space-y-4">
              {learningResources.map((resource) => (
                <a
                  key={resource.name}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-medium group-hover:text-blue-400 transition-colors">
                        {resource.name}
                      </h4>

                      <p className="text-gray-400 text-sm mt-1">
                        {resource.description}
                      </p>
                    </div>

                    <span className="text-blue-400 text-lg">
                      ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Learning
