import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowDown, ExternalLink, ChevronRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personal } from '../data/personal';

// Animated counter for numbers
function CountUp({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const numeric = parseInt(target);
  const suffix = target.replace(/[0-9]/g, '');

  useEffect(() => {
    let start = 0;
    const step = numeric / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= numeric) {
        setCount(numeric);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [numeric, duration]);

  return <>{count}{suffix}</>;
}

// Role cycling component
function RoleCycler({ roles }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(c => (c + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <div className="relative h-[1.3em] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={current}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-0 font-mono text-sm md:text-base tracking-[0.2em] text-[#FF3030]"
        >
          {roles[current]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

// Profile placeholder component
function ProfileImage() {
  return (
    <div className="profile-placeholder w-full h-full rounded-sm relative">
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,48,48,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,48,48,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full gap-4 text-center p-6">
        {/* Silhouette */}
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center">
            <svg viewBox="0 0 80 80" className="w-16 h-16 text-[#333]" fill="currentColor">
              <circle cx="40" cy="28" r="16" />
              <ellipse cx="40" cy="68" rx="28" ry="18" />
            </svg>
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#FF3030] rounded-full" />
        </div>
        <div className="space-y-1">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#444] uppercase">
            Replace with your photo
          </p>
          <p className="font-mono text-[9px] text-[#333] tracking-wider">
            /src/assets/profile.jpg
          </p>
        </div>
      </div>
      {/* Corner accents */}
      <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-[#FF3030]" />
      <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-[#FF3030]" />
      <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-[#FF3030]" />
      <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-[#FF3030]" />
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const handleScrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Stagger children for letter reveal
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.04, delayChildren: 0.3 },
    },
  };
  const letterVariant = {
    hidden: { y: '110%', opacity: 0 },
    show: { y: '0%', opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  const heroWord = "PORTFOLIO";

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#080808]"
    >
      {/* Background red glow */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-[#FF3030]/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-[#FF3030]/2 blur-[100px] pointer-events-none" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(#F5F5F5 1px, transparent 1px),
            linear-gradient(90deg, #F5F5F5 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 w-full pt-28 pb-16 md:pt-32 md:pb-20">

        {/* Top meta row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center gap-6 mb-8 md:mb-12"
        >
          <div className="flex items-center gap-2 text-[#999]">
            <MapPin size={12} className="text-[#FF3030]" />
            <span className="font-mono text-xs tracking-[0.15em] uppercase">{personal.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
            <span className="font-mono text-xs tracking-[0.15em] text-[#555] uppercase">Available for projects</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 lg:gap-16 items-start">
          {/* Left: Typography */}
          <div>
            {/* Giant PORTFOLIO heading */}
            <div className="overflow-hidden mb-2 md:mb-4">
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="flex flex-wrap"
                aria-label="PORTFOLIO"
              >
                {heroWord.split('').map((char, i) => (
                  <div key={i} className="overflow-hidden">
                    <motion.span
                      variants={letterVariant}
                      className="block font-sora font-bold text-[clamp(3.5rem,10vw,9rem)] leading-none tracking-[-0.02em] text-[#F5F5F5]"
                      style={{ display: 'inline-block' }}
                    >
                      {char}
                    </motion.span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Name */}
            <div className="overflow-hidden mb-6 md:mb-8">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="font-grotesk font-semibold text-[clamp(1.4rem,4vw,3.2rem)] tracking-[0.08em] text-[#F5F5F5]/90"
              >
                {personal.fullBrandName}
              </motion.h1>
            </div>

            {/* Gradient divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="gradient-line-left w-32 mb-6"
              style={{ transformOrigin: 'left' }}
            />

            {/* Cycling role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="mb-8"
            >
              <RoleCycler roles={personal.roles} />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="font-grotesk text-[clamp(1rem,2vw,1.3rem)] font-light text-[#F5F5F5]/80 leading-relaxed max-w-xl mb-4"
            >
              {personal.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="font-inter text-sm text-[#666] leading-relaxed max-w-lg mb-10 md:mb-12"
            >
              {personal.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="btn-primary"
              >
                View My Projects
                <ChevronRight size={16} />
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="btn-secondary"
              >
                Let's Connect
              </a>
            </motion.div>

            {/* Social icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="flex items-center gap-5"
            >
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#555] hover:text-[#FF3030] transition-colors duration-300"
                aria-label="GitHub"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#555] hover:text-[#FF3030] transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={20} />
              </a>
              <div className="h-4 w-px bg-[#292929]" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#444] uppercase">
                CS Engineering Student
              </span>
            </motion.div>
          </div>

          {/* Right: Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto lg:mx-0 w-[260px] h-[320px] md:w-[300px] md:h-[380px] lg:w-full lg:h-[440px]"
          >
            {/* Red glow behind image */}
            <div className="absolute -inset-4 bg-[#FF3030]/5 blur-2xl rounded-sm" />
            <div className="relative w-full h-full border border-[#292929]">
              <ProfileImage />
            </div>

            {/* Stats floating below image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="absolute -bottom-4 -left-4 bg-[#111111] border border-[#292929] p-4 red-glow-sm"
            >
              <div className="font-mono text-[10px] text-[#555] tracking-widest uppercase mb-1">Projects Built</div>
              <div className="font-sora font-bold text-2xl text-[#F5F5F5]">7+</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="absolute -top-4 -right-4 bg-[#111111] border border-[#292929] p-4 red-glow-sm"
            >
              <div className="font-mono text-[10px] text-[#555] tracking-widest uppercase mb-1">Tech Stack</div>
              <div className="font-sora font-bold text-2xl text-[#FF3030]">20+</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-16 md:mt-20 overflow-hidden border-t border-[#292929]/50 pt-6"
        >
          <div className="marquee-track">
            {[...Array(2)].map((_, gi) => (
              <div key={gi} className="flex items-center gap-8 pr-8">
                {personal.roles.concat(['BHUBANESWAR', 'INDIA', 'GITAM']).map((role, i) => (
                  <React.Fragment key={i}>
                    <span className="font-mono text-xs tracking-[0.3em] text-[#333] whitespace-nowrap uppercase">{role}</span>
                    <span className="text-[#FF3030] text-xs">◆</span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.6 }}
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group cursor-pointer bg-transparent border-none"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[9px] tracking-[0.3em] text-[#444] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} className="text-[#FF3030]" />
        </motion.div>
      </motion.button>
    </section>
  );
}
