import { PROJECTS } from '../constants';
import { FiExternalLink, FiGithub, FiArrowRight } from 'react-icons/fi';

export const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16 animate-slideInUp">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-600 dark:text-cyan-400 mb-2 block">
            Portfolio Showcase
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-teal-400">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A selection of my recent projects showcasing my expertise in web and mobile development
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => {
            const hasDemo = Boolean(project.demoLink && project.demoLink !== '#');
            const hasGithub = Boolean(project.githubLink && project.githubLink !== '#');

            const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
              const target = e.target as HTMLElement;
              if (target.closest('a') || target.closest('button')) {
                return;
              }
              if (hasDemo) {
                window.open(project.demoLink, '_blank', 'noopener,noreferrer');
              }
            };

            return (
              <div
                key={project.id}
                onClick={handleCardClick}
                className={`animate-slideInUp group flex flex-col h-full bg-white dark:bg-slate-800/90 rounded-2xl border border-gray-200/90 dark:border-slate-700/80 shadow-md overflow-hidden hover:shadow-2xl hover:border-blue-500/50 dark:hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-2 backdrop-blur-sm ${
                  hasDemo ? 'cursor-pointer' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                title={hasDemo ? `Buka ${project.title}` : undefined}
              >
                {/* Image Container with Mock Header & Zoom */}
                <div className="relative h-56 bg-slate-100 dark:bg-slate-950 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  
                  {/* Subtle top glare/gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"></div>

                  {/* Hover Open Pill Badge */}
                  {hasDemo && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white text-xs font-semibold flex items-center gap-2 bg-slate-900/90 px-4 py-2 rounded-full backdrop-blur-md border border-white/20 shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <span>Buka Website / App</span>
                        <FiExternalLink />
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-300 mb-5 flex-grow line-clamp-4 leading-relaxed text-sm font-normal">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/40 rounded-lg text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-slate-700/60 mt-auto">
                    {hasDemo && (
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 hover:from-blue-700 hover:via-cyan-700 hover:to-teal-700 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 flex items-center justify-center gap-2 group/link text-sm cursor-pointer"
                      >
                        <span>Kunjungi</span>
                        <FiArrowRight className="group-hover/link:translate-x-1 transition-transform" />
                      </a>
                    )}
                    {hasGithub ? (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-4 py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group/link text-sm"
                      >
                        <span>Code</span>
                        <FiGithub className="group-hover/link:scale-110 transition-transform" />
                      </a>
                    ) : (
                      !hasDemo && (
                        <span className="text-xs text-gray-400 italic py-2">Link segera hadir</span>
                      )
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
