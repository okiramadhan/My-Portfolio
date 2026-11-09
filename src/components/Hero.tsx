import { useRef, useState } from 'react';
import { FiArrowDown, FiLinkedin, FiMail, FiInstagram, FiArrowRight } from 'react-icons/fi';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../constants';
import { scrollToSection } from '../utils/helpers';

export const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    heroRef.current.style.setProperty('--mouse-x', `${x}px`);
    heroRef.current.style.setProperty('--mouse-y', `${y}px`);
    if (!isHovered) setIsHovered(true);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative min-h-screen bg-[#0b1120] text-white flex items-center justify-center pt-28 pb-20 overflow-hidden select-none sm:select-auto"
      style={{
        ['--mouse-x' as string]: '50%',
        ['--mouse-y' as string]: '50%',
      }}
    >
      {/* =========================================================================
          ANIMATED CYBER GRID BACKGROUND LAYERS
          ========================================================================= */}
      
      {/* 1. Base Moving Grid (Slow diagonal cyber drift) */}
      <div className="absolute inset-0 animate-grid-drift pointer-events-none -z-0"></div>

      {/* 2. Interactive Spotlight Grid (Illuminates cyan grid lines directly under cursor) */}
      <div 
        className={`hero-grid-interactive transition-opacity duration-500 pointer-events-none -z-0 ${
          isHovered ? 'opacity-100' : 'opacity-40'
        }`}
      ></div>

      {/* 3. Soft Ambient Radial Spotlight following cursor */}
      <div 
        className={`hero-mouse-spotlight transition-opacity duration-500 pointer-events-none -z-0 ${
          isHovered ? 'opacity-100' : 'opacity-30'
        }`}
      ></div>

      {/* 4. Scanning Cyber Beam Ray (Horizontal laser scanline sweeping across grid) */}
      <div className="animate-scan-beam -z-0"></div>

      {/* 5. Floating Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] bg-gradient-to-tr from-blue-600/20 via-cyan-400/15 to-teal-400/10 rounded-full blur-[140px] pointer-events-none animate-float-slow -z-0"></div>
      <div className="absolute bottom-12 right-12 w-[380px] h-[380px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none animate-float-reverse -z-0"></div>
      <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none animate-float-slow -z-0"></div>

      {/* 6. Subtle Cyber Grid Crosshair Points (+) */}
      <div className="absolute top-24 left-[12%] text-cyan-400/35 font-mono text-sm pointer-events-none select-none animate-pulse">
        +
      </div>
      <div className="absolute top-[48%] left-[6%] text-blue-400/30 font-mono text-xs pointer-events-none select-none animate-pulse delay-700">
        +
      </div>
      <div className="absolute top-[35%] right-[10%] text-cyan-400/35 font-mono text-sm pointer-events-none select-none animate-pulse delay-300">
        +
      </div>
      <div className="absolute bottom-32 left-[25%] text-teal-400/30 font-mono text-xs pointer-events-none select-none animate-pulse delay-1000">
        +
      </div>
      <div className="absolute bottom-24 right-[18%] text-blue-400/35 font-mono text-sm pointer-events-none select-none animate-pulse delay-500">
        +
      </div>

      {/* =========================================================================
          HERO MAIN CONTENT
          ========================================================================= */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fadeIn space-y-6">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs sm:text-sm font-semibold shadow-sm backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Full-Time Software Developer at PT. Metanouva Informatika</span>
            </div>

            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-3">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-300 bg-clip-text text-transparent">
                  Oki
                </span>
              </h1>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-100 mb-4 leading-snug tracking-tight">
                {PERSONAL_INFO.subtitle}
              </h2>
            </div>

            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-xl font-normal">
              {PERSONAL_INFO.bio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-3.5 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 hover:from-blue-700 hover:via-cyan-700 hover:to-teal-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Lihat Project Saya</span>
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3.5 bg-slate-800/80 backdrop-blur-md text-slate-100 border border-slate-700 hover:border-cyan-400 font-semibold rounded-xl hover:bg-slate-700/80 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-sm cursor-pointer"
              >
                Hubungi Saya
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-3">
              <span className="text-xs uppercase tracking-wider font-bold text-slate-400 mr-2">
                Connect:
              </span>
              <a
                href={SOCIAL_LINKS[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-blue-500 hover:text-blue-400 hover:bg-slate-700 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={20} />
              </a>
              <a
                href={SOCIAL_LINKS[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-pink-500 hover:text-pink-400 hover:bg-slate-700 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                aria-label="Instagram"
              >
                <FiInstagram size={20} />
              </a>
              <a
                href={SOCIAL_LINKS[2].url}
                className="p-3 rounded-xl bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-red-500 hover:text-red-400 hover:bg-slate-700 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                aria-label="Email"
              >
                <FiMail size={20} />
              </a>
            </div>
          </div>

          {/* Right - Profile Image with Sleek Modern Frame */}
          <div className="flex items-center justify-center order-first md:order-last">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-96 lg:h-96 group">
              {/* Outer decorative gradient border ring */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-blue-500 via-cyan-400 to-teal-400 rounded-3xl blur-xl opacity-40 group-hover:opacity-75 transition duration-700 animate-pulse"></div>
              
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-700/70 bg-slate-900">
                <img 
                  src="/images/me.jpeg" 
                  alt="Muhammad Oki Ramadhan" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-700/50 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-white">Muhammad Oki Ramadhan</p>
                      <p className="text-[10px] sm:text-xs text-cyan-400 font-semibold">Software Developer</p>
                    </div>
                    <span className="flex h-2.5 w-2.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-16 sm:mt-20 flex justify-center">
          <button
            onClick={() => scrollToSection('about')}
            className="group flex flex-col items-center gap-2 p-2 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
            aria-label="Scroll down"
          >
            <span className="text-[11px] font-semibold uppercase tracking-widest opacity-80 group-hover:opacity-100">Explore</span>
            <div className="p-2 rounded-full border border-slate-700 bg-slate-800/60 backdrop-blur-sm group-hover:border-cyan-400 group-hover:-translate-y-0.5 transition-all">
              <FiArrowDown size={18} className="animate-bounce" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
