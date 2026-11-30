import ProfileCard from './ProfileCard'

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 lg:px-10 pt-20"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">

      <div className="max-w-2x1 animate-fade-up">
        <p className="text-blue-400 text-md font-medium mb-5">
           Hello, I'm
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
          An Aspiring
          <br />
          Software Developer
        </h1>

        <h2 className="text-xl sm:text-2xl text-blue-400 mt-4">
          Frontend Development Focus
        </h2>

        <p className="text-gray-400 max-w-xl mt-6 leading-relaxed">
          I build responsive, user-friendly web experiences
          while continuously exploring new technologies
          and growing as a developer.
        </p>

        <div className="flex flex-wrap gap-4 mt-8">
          <a
            href="#projects"
            className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-full font-medium transition-colors duration-300 
            transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/25
            active:scale-95"
          >
            Explore My Work ↗
          </a>

          <a
            href="#contact"
            className="border border-white/20 hover:border-blue-400 text-white hover:text-blue-400 px-6 py-3 rounded-full font-medium transition-colors duration-300
            transition-all duration-300 ease-out hover:-translate-y-1
            active:scale-95"
          >
            Contact Me
          </a>
        </div>
        </div>
        
        <ProfileCard />
        
        </div>
    </section>
  )
}

export default Hero