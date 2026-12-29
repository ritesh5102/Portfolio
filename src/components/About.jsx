const About = () => {
  const handleMouseMove = (e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)
  }

  const coreCompetencies = [
    'Data & Business Analytics',
    'SQL & Python',
    'Power BI & Reporting',
    'AI/ML Data Operations',
    'Quality & UAT Validation',
    'Machine Learning & AWS'
  ]

  return (
    <section id="about" className="py-20 bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-4 font-display">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          <div
            onMouseMove={handleMouseMove}
            className="glass-card glow-spotlight rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300"
          >
            {/* Current Role Badge */}
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Investigation Specialist at Amazon • Open to Analytics Roles
              </span>
            </div>

            <p className="text-lg text-gray-300 leading-relaxed mb-6 font-sans">
              I am currently working as an <span className="text-white font-semibold">Investigation Specialist at Amazon</span> (Remote, India),
              where I review operational video data, investigate discrepancies, perform quality checks, and support AI/ML data operations
              through accurate human-in-the-loop reviews.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-6 font-sans">
              Focused on <span className="text-white font-semibold">Data Analyst and Business Analyst</span> roles, I bring hands-on experience
              from internships at Scatterpie Analytics and Godrej Infotech Ltd. in SQL, Python, Power BI, requirement elicitation,
              UAT validation, and machine learning workflows.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed font-sans">
              I combine strong attention to detail, structured problem-solving, and analytical rigor to transform complex
              operational and business data into reliable insights and well-documented decisions.
            </p>

            {/* B.Tech Education Sub-block */}
            <div className="border-t border-white/5 mt-8 pt-6">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 font-display">Education</h3>
              <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-3">
                <div>
                  <h4 className="font-bold text-white text-base">B.Tech in Electronics & Computer Engineering</h4>
                  <p className="text-gray-400 text-sm">Sanjivani College of Engineering (SPPU), Pune</p>
                </div>
                <span className="px-3.5 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-gray-300 whitespace-nowrap">
                  Graduating 2026
                </span>
              </div>
            </div>

            {/* Competency Pills */}
            <div className="border-t border-white/5 mt-6 pt-6">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 font-display">Focus Areas</h3>
              <div className="flex flex-wrap gap-2">
                {coreCompetencies.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3.5 py-1.5 bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/20 text-gray-300 hover:text-white hover:border-primary/45 rounded-lg text-xs font-semibold transition-all duration-300 transform hover:-translate-y-0.5 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              <a
                href="#contact"
                className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:opacity-90 transform hover:scale-105 transition-all duration-300 text-center text-sm"
              >
                Get In Touch
              </a>
              <a
                href="/Ritesh_Salve_Resume%20(2).pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-secondary/30 text-secondary hover:text-white rounded-lg font-semibold hover:bg-secondary/20 hover:border-secondary transform hover:scale-105 transition-all duration-300 text-center text-sm flex items-center justify-center gap-2"
              >
                <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View Resume
              </a>
              <a
                href="/Ritesh_Salve_Resume%20(2).pdf"
                download="Ritesh_Salve_Resume.pdf"
                className="px-6 py-3 border border-primary/30 text-primary hover:text-white rounded-lg font-semibold hover:bg-primary/20 hover:border-primary transform hover:scale-105 transition-all duration-300 text-center text-sm flex items-center justify-center gap-2"
              >
                <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
