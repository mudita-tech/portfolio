import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formStatus, setFormStatus] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus({
        type: 'error',
        message: 'Please complete all required fields.'
      });
      return;
    }

    setFormStatus({
      type: 'success',
      message: `Thank you, ${formData.name}. Your message has been recorded.`
    });

    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 sm:py-24 border-t border-zinc-800/80">
      <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
        
        <div className="rounded-2xl bg-[#181A1F] border border-zinc-800/90 p-7 sm:p-11 shadow-xl shadow-black/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            
            {/* Left Column: Direct Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#A3E635] block">
                  05 / CONTACT
                </span>
                <h2 className="text-[28px] sm:text-[34px] font-bold tracking-tight text-white">
                  Let&apos;s Work Together
                </h2>
                <p className="text-[15px] text-zinc-400 leading-[1.7] pt-1">
                  Available for WordPress development, custom WooCommerce plugins, or web engineering collaborations.
                </p>
              </div>

              {/* Email Card */}
              <div className="p-4 rounded-xl bg-[#111214] border border-zinc-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 truncate">
                  <Mail className="w-4 h-4 text-[#A3E635] shrink-0" />
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm font-medium text-white hover:text-[#A3E635] transition-colors truncate"
                  >
                    {personalInfo.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#181A1F] border border-zinc-800 text-xs text-zinc-300 hover:text-white transition-colors shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#A3E635]" />
                      <span className="text-[#A3E635]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#111214] border border-zinc-800 hover:border-zinc-600 text-sm font-medium text-zinc-200 hover:text-[#A3E635] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#111214] border border-zinc-800 hover:border-zinc-600 text-sm font-medium text-zinc-200 hover:text-[#A3E635] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-medium text-zinc-300 block">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="w-full px-4 py-3 rounded-xl text-[15px] bg-[#111214] border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#A3E635] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-medium text-zinc-300 block">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="w-full px-4 py-3 rounded-xl text-[15px] bg-[#111214] border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#A3E635] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-medium text-zinc-300 block">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry or question"
                    className="w-full px-4 py-3 rounded-xl text-[15px] bg-[#111214] border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#A3E635] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-medium text-zinc-300 block">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    required
                    className="w-full px-4 py-3 rounded-xl text-[15px] bg-[#111214] border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#A3E635] transition-colors resize-none"
                  ></textarea>
                </div>

                {formStatus && (
                  <div
                    className={`p-3.5 rounded-xl text-sm border ${
                      formStatus.type === 'error'
                        ? 'bg-red-950/40 text-red-300 border-red-900'
                        : 'bg-[#A3E635]/10 text-[#A3E635] border-[#A3E635]/30'
                    }`}
                  >
                    {formStatus.message}
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#A3E635] hover:bg-[#BEF264] text-zinc-950 transition-colors"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
