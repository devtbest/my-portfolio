function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="text-blue-400 text-sm font-medium mb-3">
            GET TO KNOW ME
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            About Me<span className="text-blue-500">.</span>
          </h2>
        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12">

          {/* Introduction */}
          <div className="space-y-6">

            <p className="text-gray-300 text-lg leading-relaxed">
              I'm an aspiring software developer driven by curiosity,
              creativity and the desire to keep growing.
            </p>

            <p className="text-gray-400 leading-relaxed">
              My interest in web development started with a simple
              curiosity about how websites are built and how the
              internet works. Over time, that curiosity grew into
              a desire to create things of my own, solve problems
              and explore the opportunities that technology offers.
            </p>

            <p className="text-gray-400 leading-relaxed">
              I'm currently focused on frontend development, where
              I enjoy turning ideas into responsive, interactive
              user-friendly web experiences.
            </p>

            <p className="text-gray-400 leading-relaxed">
             Rather than limiting myself to tutorials, I believe
             in learning through building. I've worked on projects
             such as a Sticky Notes App and a Task Management
             Dashboard, using each experience to strengthen my
             skills and problem-solving abilities.
           </p>

           <p className="text-gray-400 leading-relaxed">
             I'm now looking forward to expanding into backend
             development and gradually becoming a well-rounded
             software developer.
           </p>

           <p className="text-blue-400 font-medium">
             My mindset: Keep learning. Keep building. Keep growing.
           </p>

          </div>

          {/* Developer Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <span className="text-blue-400 text-sm">
                MY FOCUS
              </span>

              <h3 className="text-xl font-semibold mt-3">
                Frontend Development
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                Building responsive and interactive interfaces.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <span className="text-blue-400 text-sm">
                MY APPROACH
              </span>

              <h3 className="text-xl font-semibold mt-3">
                Learning Through Building
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                Turning knowledge into practical projects.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:col-span-2">
              <span className="text-blue-400 text-sm">
                MY VISION
              </span>

              <h3 className="text-xl font-semibold mt-3">
                Software Development
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                Expanding my skills across the development process.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default About