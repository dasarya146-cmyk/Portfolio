import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personal } from '../data/personal';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#experience' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

function scrollToSection(href) {
  const target = document.querySelector(href);
  if (target) {
    const y = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#080808] border-t border-[#292929]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-10 md:gap-16 mb-12">
          {/* Brand */}
          <div>
            <span className="font-sora font-bold text-2xl tracking-[0.08em] text-[#F5F5F5] block mb-3">ARYA</span>
            <p className="font-grotesk text-sm text-[#555] leading-relaxed max-w-xs">
              {personal.intro}
            </p>
            <div className="flex items-center gap-4 mt-5">
              <a href={personal.socials.github} target="_blank" rel="noopener noreferrer" className="text-[#444] hover:text-[#FF3030] transition-colors" aria-label="GitHub">
                <GithubIcon size={18} />
              </a>
              <a href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#444] hover:text-[#FF3030] transition-colors" aria-label="LinkedIn">
                <LinkedinIcon size={18} />
              </a>
              <a href={`mailto:${personal.socials.email}`} className="text-[#444] hover:text-[#FF3030] transition-colors" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#444] uppercase mb-4">Navigation</p>
            <ul className="space-y-2.5">
              {footerLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="font-grotesk text-sm text-[#555] hover:text-[#F5F5F5] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#444] uppercase mb-4">Contact</p>
            <div className="space-y-2.5">
              <a href={`mailto:${personal.socials.email}`} className="block font-grotesk text-sm text-[#555] hover:text-[#FF3030] transition-colors duration-200">
                {personal.socials.email}
              </a>
              <p className="font-mono text-[10px] text-[#333] tracking-wide">{personal.location}</p>
              <div className="flex items-center gap-2 mt-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
                <span className="font-mono text-[10px] text-[#444] tracking-wide">Available for opportunities</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-[#1a1a1a]">
          <p className="font-mono text-[10px] text-[#333] tracking-[0.15em] text-center md:text-left">
            © {year} ARYASMRUTI DAS. Designed & Developed by Aryasmruti Das.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 font-mono text-[10px] tracking-[0.15em] text-[#444] hover:text-[#FF3030] transition-colors duration-200 uppercase group"
            aria-label="Back to top"
          >
            Back to top
            <div className="w-6 h-6 border border-[#292929] flex items-center justify-center group-hover:border-[#FF3030]/40 transition-colors">
              <ArrowUp size={11} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
