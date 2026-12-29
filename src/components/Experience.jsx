const Experience = () => {
  const experiences = [
    {
      title: 'Investigation Specialist',
      company: 'Amazon',
      duration: 'October 2026 – Present',
      location: 'Remote, India',
      isCurrent: true,
      highlights: [
        'Review operational video data and investigate discrepancies to ensure accurate annotations.',
        'Perform quality checks and validate operational data according to established guidelines.',
        'Support AI/ML data operations through accurate human-in-the-loop reviews.',
        'Apply analytical thinking, attention to detail, and problem-solving while maintaining quality and productivity standards.',
      ],
    },
    {
      title: 'Data Analytics Trainee',
      company: 'Scatterpie Analytics',
      duration: 'Aug 2025 – Nov 2025',
      highlights: [
        'Elicited and documented detailed business requirements using scenario-based techniques; produced functional specifications and project definition documents that guided Python and SQL pipeline development for client KPI dashboards.',
        'Executed system test scripts and participated in UAT processes — validated data accuracy, tracked issues, assumptions, and dependencies, and maintained change control documentation throughout the project lifecycle.',
        'Engaged stakeholders to resolve requirement conflicts and effectively presented analytical options and recommendations, enabling informed decisions across business and technology teams.',
      ],
    },
    {
      title: 'Data Analyst Intern',
      company: 'Godrej Infotech Ltd.',
      duration: 'Jan 2025 – Mar 2025',
      highlights: [
        'Conducted post-engagement requirement elicitation with operations and management teams; documented use cases and translated business needs into functional database table structures using MySQL, supporting 12+ Power BI dashboard implementations.',
        'Analysed 10,000+ client records and produced project scoping documents, trend analysis reports, and pricing strategy insights — directly adopted by the client business team after structured stakeholder presentations.',
        'Built and validated an ML pipeline for stock-out risk prediction — managed project risks, test execution, and system performance analysis, reducing incidents by 15% with measurable client impact.',
      ],
    },
  ]

  const handleMouseMove = (e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-20 bg-darker relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.03),transparent_70%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 id="experience-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-4 font-display">
            Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>

        <ol className="max-w-3xl mx-auto relative space-y-8 before:hidden sm:before:block before:content-[''] before:absolute before:left-3 before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-primary/60 before:via-secondary/40 before:to-white/10">
          {experiences.map((exp) => (
            <li key={`${exp.company}-${exp.title}`} className="relative sm:pl-10">
              <span
                aria-hidden="true"
                className={`hidden sm:flex absolute left-[5px] top-8 w-3.5 h-3.5 rounded-full border-2 border-darker z-10 ${
                  exp.isCurrent
                    ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]'
                    : 'bg-gradient-to-r from-primary to-secondary'
                }`}
              ></span>

              <article
                onMouseMove={handleMouseMove}
                className={`glass-card glow-spotlight rounded-2xl p-6 sm:p-8 hover:-translate-y-1 transition-all duration-300 ${
                  exp.isCurrent ? 'border-primary/25 bg-gradient-to-br from-primary/5 via-dark/40 to-dark/40' : ''
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                  <div>
                    {exp.isCurrent && (
                      <div className="mb-2.5">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                          Current Role
                        </span>
                      </div>
                    )}
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 font-display">
                      {exp.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <p className="text-primary text-base sm:text-lg font-semibold">
                        {exp.company}
                      </p>
                      {exp.location && (
                        <span className="inline-flex items-center gap-1.5 text-sm text-gray-400">
                          <span aria-hidden="true" className="text-gray-600">•</span>
                          {exp.location}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="sm:text-right flex-shrink-0">
                    <span className="inline-block px-3.5 py-1.5 bg-primary/15 border border-primary/25 text-primary rounded-full text-xs sm:text-sm font-medium whitespace-nowrap">
                      {exp.duration}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 font-display">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.highlights.map((highlight, highlightIndex) => (
                      <li
                        key={highlightIndex}
                        className="flex items-start gap-3 text-gray-300 text-sm sm:text-base leading-relaxed font-sans"
                      >
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 mt-2 bg-gradient-to-r from-primary to-secondary rounded-full flex-shrink-0"
                        ></span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
