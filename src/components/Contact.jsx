import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, Send, ArrowUpRight, MessageSquare, MessageCircle, CheckCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import { personal } from '../data/personal';

const whatsappNumber = personal.phone.replace(/\D/g, '');
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi Aryasmruti, I visited your portfolio and would like to connect!")}`;
const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(personal.socials.email)}`;

const socials = [
  { icon: MessageCircle, label: 'WhatsApp', href: whatsappUrl, handle: personal.phone },
  { icon: Mail, label: 'Gmail', href: gmailComposeUrl, handle: personal.socials.email },
  { icon: Phone, label: 'Call', href: `tel:${personal.phone.replace(/\s+/g, '')}`, handle: personal.phone },
  { icon: LinkedinIcon, label: 'LinkedIn', href: personal.socials.linkedin, handle: 'arya-das-b1781a2b0' },
  { icon: GithubIcon, label: 'GitHub', href: personal.socials.github, handle: '@dasarya146-cmyk' },
  { icon: InstagramIcon, label: 'Instagram', href: personal.socials.instagram, handle: '@mrperfect.005' },
];

function FormField({ label, id, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="form-label">{label}</label>
      {props.type === 'textarea' ? (
        <textarea id={id} {...props} className="form-input resize-none" />
      ) : (
        <input id={id} {...props} className="form-input" />
      )}
    </div>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.open(
      `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(personal.socials.email)}&su=${subject}&body=${body}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-[#0a0a0a]" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-px gradient-line opacity-20" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#FF3030]/3 blur-[140px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="section-label">06 — Contact</span>
            <div className="flex-1 h-px bg-[#292929] max-w-[80px]" />
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-sora font-bold text-[clamp(1.8rem,5vw,4.5rem)] leading-tight tracking-tight text-[#F5F5F5]"
            >
              LET'S BUILD SOMETHING
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-sora font-bold text-[clamp(1.8rem,5vw,4.5rem)] leading-tight tracking-tight text-[#FF3030]"
            >
              EXTRAORDINARY.
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 font-grotesk text-[1rem] text-[#666] max-w-xl leading-relaxed"
          >
            Have an interesting idea, collaboration opportunity or technical challenge? Reach out directly via WhatsApp, Gmail, or the message composer below.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Quick direct action buttons */}
            <div className="flex flex-wrap gap-3 mb-7">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs py-2.5 px-5"
              >
                <MessageCircle size={15} />
                Chat on WhatsApp
              </a>
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs py-2.5 px-5"
              >
                <Mail size={15} />
                Email via Gmail
              </a>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FormField
                  label="Your Name"
                  id="name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
                <FormField
                  label="Email Address"
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <FormField
                label="Subject"
                id="subject"
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Project Collaboration / Opportunity"
                required
              />

              <FormField
                label="Message"
                id="message"
                type="textarea"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project, idea or how you'd like to connect..."
                rows={6}
                required
              />

              <button
                type="submit"
                className="btn-primary w-full justify-center"
              >
                {sent ? (
                  <><CheckCircle size={16} /> Opened in Gmail</>
                ) : (
                  <><Send size={16} /> Send via Gmail</>
                )}
              </button>
            </form>
          </motion.div>

          {/* Socials + info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-8"
          >
            {/* Get in touch cards */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <MessageSquare size={14} className="text-[#FF3030]" />
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#555] uppercase">Direct Channels</span>
              </div>
              <div className="space-y-3">
                {socials.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.a
                      key={s.label}
                      href={s.href}
                      target={s.label !== 'Call' ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                      className="flex items-center justify-between p-4 bg-[#111111] border border-[#292929] hover:border-[#FF3030]/40 group transition-all duration-300"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#1a1a1a] border border-[#292929] flex items-center justify-center group-hover:border-[#FF3030]/30 group-hover:bg-[#FF3030]/5 transition-all duration-300">
                          <Icon size={15} className="text-[#555] group-hover:text-[#FF3030] transition-colors duration-300" />
                        </div>
                        <div>
                          <div className="font-grotesk text-sm text-[#F5F5F5] font-medium group-hover:text-white transition-colors">{s.label}</div>
                          <div className="font-mono text-[10px] text-[#555] tracking-wide">{s.handle}</div>
                        </div>
                      </div>
                      <ArrowUpRight size={14} className="text-[#333] group-hover:text-[#FF3030] transition-colors duration-300" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Availability note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="p-5 bg-[#111111] border border-[#292929]"
            >
              <p className="font-mono text-[10px] text-[#444] leading-relaxed tracking-wide">
                Available for internships, entry-level software/AI roles, and collaborative projects. Fastest response via WhatsApp or Gmail.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px gradient-line opacity-20" />
    </section>
  );
}
