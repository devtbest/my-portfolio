function Skills() {

  const skillCategories = [
    {
      title: 'Frontend Development',
      description: 'Building the visual and interactive parts of the web.',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    },
    {
      title: 'Frameworks & Libraries',
      description: 'Tools for building modern user interfaces.',
      skills: ['React', 'Tailwind CSS', 'Bootstrap'],
    },
    {
      title: 'Tools & Workflow',
      description: 'Tools I use to write, manage and debug code.',
      skills: ['Git', 'GitHub', 'VS Code', 'Chrome DevTools'],
    },
  ]

  return (
    <section id="skills" className="py-24 px-6 lg:px-10">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="text-blue-400 text-sm font-medium mb-3">
            WHAT I WORK WITH
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            My Skills<span className="text-blue-500">.</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-xl">
            Technologies and tools I use to bring ideas
            to life and continuously improve my craft.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-blue-400/40 transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-lg hover:shadow-blue-500/10"
            >

              <span className="text-blue-400 text-sm font-medium">
                0{index + 1}
              </span>

              <h3 className="text-xl font-semibold mt-4">
                {category.title}
              </h3>

              <p className="text-gray-400 text-sm mt-3 mb-6">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-2">

                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Skills