import { SKILLS } from '../constants';
import { FiLayout, FiServer, FiSmartphone, FiCpu } from 'react-icons/fi';

export const Skills = () => {
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'frontend':
        return <FiLayout size={20} className="text-blue-500" />;
      case 'backend':
        return <FiServer size={20} className="text-emerald-500" />;
      case 'mobile':
        return <FiSmartphone size={20} className="text-cyan-500" />;
      default:
        return <FiCpu size={20} className="text-teal-500" />;
    }
  };

  const getGradientBorder = (category: string) => {
    switch (category.toLowerCase()) {
      case 'frontend':
        return 'from-blue-500 to-cyan-500';
      case 'backend':
        return 'from-emerald-500 to-teal-500';
      case 'mobile':
        return 'from-cyan-500 to-indigo-500';
      default:
        return 'from-teal-500 to-indigo-500';
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-50/60 dark:bg-slate-900/60 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[110px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16 animate-slideInUp">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-600 dark:text-cyan-400 mb-2 block">
            Capabilities & Tools
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-teal-400">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILLS.map((skillGroup, index) => (
            <div
              key={index}
              className="animate-slideInUp relative flex flex-col p-7 bg-white dark:bg-slate-800/90 rounded-2xl border border-gray-200/80 dark:border-slate-700/80 shadow-md hover:shadow-xl hover:border-blue-500/40 dark:hover:border-cyan-500/40 hover:-translate-y-1.5 transition-all duration-300 backdrop-blur-sm group overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Top Accent Gradient Bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${getGradientBorder(skillGroup.category)}`}></div>

              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100 dark:border-slate-700/60 pt-1">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-gray-200/60 dark:border-slate-700/60 group-hover:scale-110 transition-transform">
                    {getCategoryIcon(skillGroup.category)}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {skillGroup.category}
                  </h3>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-cyan-300 border border-blue-200/50 dark:border-blue-700/40">
                  {skillGroup.skills.length} skills
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {skillGroup.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-gray-50 dark:bg-slate-900/90 text-gray-800 dark:text-gray-200 border border-gray-200/70 dark:border-slate-700/80 hover:border-cyan-500/60 hover:bg-cyan-50/50 dark:hover:bg-slate-700/80 hover:text-blue-600 dark:hover:text-cyan-300 hover:scale-105 transition-all duration-200 shadow-2xs"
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
  );
};
