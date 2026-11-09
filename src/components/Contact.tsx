import { useState } from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../constants';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiInstagram, FiSend, FiCheckCircle } from 'react-icons/fi';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link
    const mailtoLink = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    window.location.href = mailtoLink;
    
    // Reset form and show success message
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    // Hide success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactMethods = [
    {
      icon: FiMail,
      label: 'Email',
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
    },
    {
      icon: FiPhone,
      label: 'Phone',
      value: PERSONAL_INFO.phone,
      href: `tel:${PERSONAL_INFO.phone}`,
    },
    {
      icon: FiMapPin,
      label: 'Location',
      value: PERSONAL_INFO.location,
      href: '#',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-slate-50/60 dark:bg-slate-900/60 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[110px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16 animate-slideInUp">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-600 dark:text-cyan-400 mb-2 block">
            Let's Talk
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-teal-400">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Have a question or want to collaborate? Feel free to reach out! I'm always open to discussing new opportunities and projects.
          </p>
        </div>

        {/* Contact Methods Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            const isClickable = method.href !== '#';
            return (
              <a
                key={index}
                href={method.href}
                className={`animate-slideInUp p-7 bg-white dark:bg-slate-800/90 rounded-2xl border border-gray-200/90 dark:border-slate-700/80 shadow-md hover:shadow-xl hover:border-blue-500/40 dark:hover:border-cyan-500/40 hover:-translate-y-1.5 transition-all duration-300 text-center backdrop-blur-sm group ${
                  !isClickable ? 'cursor-default' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3.5 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl text-white shadow-md shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={24} />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                  {method.label}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 font-medium break-all">{method.value}</p>
              </a>
            );
          })}
        </div>

        {/* Contact Form and Social */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div className="animate-slideInUp p-7 sm:p-9 bg-white dark:bg-slate-800/90 rounded-2xl border border-gray-200/90 dark:border-slate-700/80 shadow-md">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Send Me a Message
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              Fill out the form below and I'll get back to you as soon as possible.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-wider font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 dark:border-slate-700 rounded-xl bg-slate-50/70 dark:bg-slate-900/90 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500 transition-all text-sm"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-wider font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 dark:border-slate-700 rounded-xl bg-slate-50/70 dark:bg-slate-900/90 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500 transition-all text-sm"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs uppercase tracking-wider font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 dark:border-slate-700 rounded-xl bg-slate-50/70 dark:bg-slate-900/90 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500 transition-all text-sm"
                  placeholder="Project Inquiry"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-wider font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-200 dark:border-slate-700 rounded-xl bg-slate-50/70 dark:bg-slate-900/90 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500 transition-all resize-none text-sm"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3.5 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 hover:from-blue-700 hover:via-cyan-700 hover:to-teal-700 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Send Message</span>
                <FiSend size={16} />
              </button>

              {submitted && (
                <div className="p-4 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-300 dark:border-emerald-700/60 text-emerald-800 dark:text-emerald-300 rounded-xl text-sm flex items-center gap-2">
                  <FiCheckCircle className="text-emerald-500 shrink-0" size={18} />
                  <span>Message sent! I'll get back to you soon.</span>
                </div>
              )}
            </form>
          </div>

          {/* Social Links & Direct Info */}
          <div className="animate-slideInUp space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Connect With Me
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Follow me on social media or reach out via email. Let's connect and create something amazing together!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={SOCIAL_LINKS[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl text-white font-semibold shadow-md shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-1 transition-all duration-300 flex items-center gap-3.5 group"
              >
                <div className="p-2.5 bg-white/10 rounded-xl group-hover:scale-110 transition-transform">
                  <FiLinkedin size={22} />
                </div>
                <span>LinkedIn</span>
              </a>

              <a
                href={SOCIAL_LINKS[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 bg-gradient-to-br from-pink-600 via-rose-600 to-red-500 rounded-2xl text-white font-semibold shadow-md shadow-pink-500/20 hover:shadow-xl hover:shadow-pink-500/30 hover:-translate-y-1 transition-all duration-300 flex items-center gap-3.5 group"
              >
                <div className="p-2.5 bg-white/10 rounded-xl group-hover:scale-110 transition-transform">
                  <FiInstagram size={22} />
                </div>
                <span>Instagram</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-5 bg-gradient-to-br from-teal-600 to-emerald-600 sm:col-span-2 rounded-2xl text-white font-semibold shadow-md shadow-teal-500/20 hover:shadow-xl hover:shadow-teal-500/30 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3.5 group"
              >
                <div className="p-2.5 bg-white/10 rounded-xl group-hover:scale-110 transition-transform">
                  <FiMail size={22} />
                </div>
                <span>Email ({PERSONAL_INFO.email})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
