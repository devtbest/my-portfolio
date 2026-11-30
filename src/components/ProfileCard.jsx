function ProfileCard() {
  return (
    <div className="relative flex items-center justify-center animate-fade-up">

      {/* Background Glow */}
      <div className="absolute w-72 h-72 bg-blue-600/20 rounded-full blur-3xl">
      </div>

      {/* Profile Card */}
      <div className="relative w-full max-w-sm bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

        {/* Top Section */}
        <div className="flex items-center justify-between mb-10">
          <span className="text-gray-400 text-sm">
            Developer Profile
          </span>

          <span className="text-blue-400 text-sm">
             2026
          </span>
        </div>

        {/* Developer Icon */}
        <div className="w-20 h-20 rounded-2xl bg-blue-600/20 border border-blue-400/30 flex items-center justify-center mb-6">
          <span className="text-4xl text-blue-400 font-bold">
            {"</>"}
          </span>
        </div>

        {/* Developer Details */}
        <h3 className="text-2xl font-bold mb-2">
          Frontend Developer
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed mb-8">
          Building responsive and interactive web experiences while expanding my knowledge of modern software development.
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'].map((skill) => (
            <span
              key={skill}
              className="px-3 py-2 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Bottom Status */}
        <div className="flex items-center gap-2 mt-8 pt-6 border-t border-white/10">
          <span className="w-2 h-2 rounded-full bg-green-400"></span>

          <span className="text-gray-400 text-xs">
            Always learning. Always building.
          </span>
        </div>

      </div>
    </div>
  )
}

export default ProfileCard