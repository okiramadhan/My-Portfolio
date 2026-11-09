import { FiLinkedin, FiMail, FiHeart, FiInstagram, FiArrowUp } from 'react-icons/fi';
import { SOCIAL_LINKS } from '../constants';
import { scrollToSection } from '../utils/helpers';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-900 dark:bg-black text-white pt-16 pb-12 transition-colors duration-300 overflow-hidden">
      {/* Top Gradient Divider Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Muhammad Oki Ramadhan
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Software Developer specializing in React, Flutter, and mobile development.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('skills')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  Skills
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Social Links & Back to Top */}
          <div>
            <h4 className="text-base font-bold mb-4 text-white">Connect</h4>
            <div className="flex gap-3 mb-6">
              <a
                href={SOCIAL_LINKS[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800/90 border border-slate-700/80 rounded-xl hover:bg-blue-600 hover:border-blue-500 transition-all duration-300 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={18} />
              </a>
              <a
                href={SOCIAL_LINKS[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800/90 border border-slate-700/80 rounded-xl hover:bg-pink-600 hover:border-pink-500 transition-all duration-300 hover:-translate-y-1"
                aria-label="Instagram"
              >
                <FiInstagram size={18} />
              </a>
              <a
                href={SOCIAL_LINKS[2].url}
                className="p-3 bg-slate-800/90 border border-slate-700/80 rounded-xl hover:bg-emerald-600 hover:border-emerald-500 transition-all duration-300 hover:-translate-y-1"
                aria-label="Email"
              >
                <FiMail size={18} />
              </a>
            </div>

            <div>
              <button
                onClick={() => scrollToSection('home')}
                className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700/60 text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <FiArrowUp size={14} />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-800 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>
            © {currentYear} Muhammad Oki Ramadhan. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Made with <FiHeart size={14} className="text-red-500 fill-red-500" /> using React & TypeScript
          </p>
          <div>
            Last Updated: {new Date().toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
