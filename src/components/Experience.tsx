import { EXPERIENCE, EDUCATION } from '../constants';
import { FiBriefcase, FiAward, FiCalendar } from 'react-icons/fi';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16 animate-slideInUp">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-600 dark:text-cyan-400 mb-2 block">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
            Experience &<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-teal-400"> Education</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        {/* Experience and Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14">
          {/* Work Experience */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
              <span className="p-3 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-cyan-400 border border-blue-500/20">
                <FiBriefcase size={22} />
              </span>
              <span>Work Experience</span>
            </h3>

            <div className="space-y-6 relative border-l-2 border-blue-500/30 dark:border-blue-500/20 ml-4 pl-6 sm:pl-8">
              {EXPERIENCE.map((job, index) => {
                const isCurrent = job.duration.toLowerCase() === 'present';
                return (
                  <div
                    key={job.id}
                    className="animate-slideInUp relative p-6 sm:p-7 bg-white dark:bg-slate-800/90 rounded-2xl border border-gray-200/90 dark:border-slate-700/80 shadow-md hover:shadow-xl hover:border-blue-500/40 dark:hover:border-cyan-500/40 transition-all duration-300 group hover:-translate-y-1"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {/* Timeline dot */}
                    <div className="absolute -left-[33px] sm:-left-[41px] top-7 flex items-center justify-center">
                      {isCurrent && (
                        <span className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-blue-400 opacity-75"></span>
                      )}
                      <span className="relative w-4 h-4 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-full border-4 border-white dark:border-slate-900 shadow-md"></span>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <h4 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                          {job.position}
                        </h4>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                          isCurrent
                            ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700/50'
                            : 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/50'
                        }`}>
                          {job.duration}
                        </span>
                      </div>

                      <p className="text-blue-600 dark:text-cyan-400 font-semibold text-sm">
                        {job.company}
                      </p>
                      
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mt-1">
                        <FiCalendar size={13} />
                        <span>{job.startDate} - {job.endDate}</span>
                      </div>

                      <ul className="mt-4 space-y-2.5">
                        {job.description.map((desc, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs md:text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
                          >
                            <span className="text-blue-500 dark:text-cyan-400 font-bold mt-0.5">›</span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technologies */}
                      <div className="mt-5 pt-4 border-t border-gray-100 dark:border-slate-700/60 flex flex-wrap gap-1.5">
                        {job.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 bg-slate-50 dark:bg-slate-900/90 text-gray-700 dark:text-gray-300 border border-gray-200/70 dark:border-slate-700/70 rounded-lg text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
              <span className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                <FiAward size={22} />
              </span>
              <span>Education</span>
            </h3>

            <div className="space-y-6 relative border-l-2 border-cyan-500/30 dark:border-cyan-500/20 ml-4 pl-6 sm:pl-8">
              {EDUCATION.map((edu, index) => (
                <div
                  key={edu.id}
                  className="animate-slideInUp relative p-6 sm:p-7 bg-white dark:bg-slate-800/90 rounded-2xl border border-gray-200/90 dark:border-slate-700/80 shadow-md hover:shadow-xl hover:border-cyan-500/40 transition-all duration-300 group hover:-translate-y-1"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[33px] sm:-left-[41px] top-7 flex items-center justify-center">
                    <span className="w-4 h-4 bg-gradient-to-tr from-cyan-500 to-teal-400 rounded-full border-4 border-white dark:border-slate-900 shadow-md"></span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white group-hover:text-cyan-500 transition-colors">
                        {edu.degree}
                      </h4>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800/50">
                        {edu.year}
                      </span>
                    </div>

                    <p className="text-cyan-600 dark:text-cyan-400 font-semibold text-sm">
                      {edu.school}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {edu.field}
                    </p>

                    {edu.description && (
                      <p className="mt-4 text-xs md:text-sm text-gray-600 dark:text-gray-300 leading-relaxed bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/50">
                        {edu.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
