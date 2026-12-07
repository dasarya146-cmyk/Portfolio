import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, MapPin, Zap, Heart } from 'lucide-react';
import { personal } from '../data/personal';
import profilePhoto from '../assets/stylish.jpg';

function CountUp({ target, duration = 1600, started }) {
  const [count, setCount] = useState(0);
  const match = String(target).match(/^(\d+(?:\.\d+)?)(.*)$/);
  const numeric = match ? parseFloat(match[1]) : 0;
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0;
  const suffix = match ? match[2] : '';

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = numeric / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= numeric) {
        setCount(numeric);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [numeric, duration, started]);

  const formatted = decimals > 0 ? count.toFixed(decimals) : Math.floor(count);
  return <>{formatted}{suffix}</>;
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <span className="section-label">{children}</span>
      <div className="flex-1 h-px bg-[#292929] max-w-[80px]" />
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const statsInView = useInView(statsRef, { once: true, margin: '-80px' });

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  return (
    <section id="about" className="relative py-24 md:py-32 bg-[#080808]" ref={ref}>
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-px gradient-line opacity-30" />
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-[#FF3030]/3 blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section heading */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          variants={fadeUp}
          className="mb-16 md:mb-20"
        >
          <SectionLabel>01 — About Me</SectionLabel>
          <div className="overflow-hidden">
            <motion.h2
              variants={{ hidden: { y: '100%' }, show: { y: 0, transition: { duration: 0.7, ease: [0.16,1,0.3,1] } } }}
              className="font-sora font-bold text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-tight text-[#F5F5F5]"
            >
              BEHIND THE
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              variants={{ hidden: { y: '100%' }, show: { y: 0, transition: { duration: 0.7, delay: 0.1, ease: [0.16,1,0.3,1] } } }}
              className="font-sora font-bold text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-tight text-[#FF3030]"
            >
              CODE.
            </motion.h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16 lg:gap-20">
          {/* Left: Content */}
          <div className="space-y-10">
            {/* Bio paragraphs */}
            {personal.bio.split('\n\n').map((para, i) => (
              <motion.p
                key={i}
                custom={i}
                initial="hidden"
                animate={isInView ? 'show' : 'hidden'}
                variants={fadeUp}
                className="font-grotesk text-[1.05rem] text-[#999] leading-[1.85] font-light"
              >
                {para}
              </motion.p>
            ))}

            {/* Philosophy quote */}
            <motion.blockquote
              custom={3}
              initial="hidden"
              animate={isInView ? 'show' : 'hidden'}
              variants={fadeUp}
              className="border-l-2 border-[#FF3030] pl-6 py-2"
            >
              <p className="font-grotesk text-[1.1rem] text-[#F5F5F5]/80 italic leading-relaxed">
                "{personal.philosophy}"
              </p>
            </motion.blockquote>

            {/* Interests */}
            <motion.div
              custom={4}
              initial="hidden"
              animate={isInView ? 'show' : 'hidden'}
              variants={fadeUp}
            >
              <div className="flex items-center gap-3 mb-4">
                <Zap size={14} className="text-[#FF3030]" />
                <span className="font-mono text-xs tracking-[0.2em] text-[#555] uppercase">Technical Interests</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {personal.interests.map((interest) => (
                  <span
                    key={interest}
                    className="font-mono text-xs tracking-wide text-[#999] border border-[#292929] px-3 py-1.5 hover:border-[#FF3030] hover:text-[#FF3030] transition-colors duration-200 cursor-default"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Photo + Education + Stats */}
          <div className="space-y-8">
            {/* Compact portrait */}
            <motion.div
              custom={1}
              initial="hidden"
              animate={isInView ? 'show' : 'hidden'}
              variants={fadeUp}
              className="relative overflow-hidden border border-[#292929] bg-[#0d0d0d] aspect-[3/4] max-h-[460px] w-full group"
            >
              <img
                src={profilePhoto}
                alt={personal.name}
                loading="lazy"
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(180deg, transparent 40%, rgba(8,8,8,0.85) 100%)',
                }}
              />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#F5F5F5] uppercase">
                  {personal.name}
                </span>
                <span className="font-mono text-[10px] tracking-[0.15em] text-[#FF3030] uppercase">
                  GITAM, BBSR
                </span>
              </div>
            </motion.div>

            {/* Education card */}
            <motion.div
              custom={2}
              initial="hidden"
              animate={isInView ? 'show' : 'hidden'}
              variants={fadeUp}
              className="bg-[#111111] border border-[#292929] p-6 card-hover"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#FF3030]/10 border border-[#FF3030]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <GraduationCap size={18} className="text-[#FF3030]" />
                </div>
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#FF3030] uppercase">Education</span>
                  <h3 className="font-grotesk font-semibold text-[#F5F5F5] mt-1 mb-1 leading-tight">
                    {personal.degree}
                  </h3>
                  <p className="font-grotesk text-sm text-[#999] mb-2 leading-relaxed">{personal.college}</p>
                  <div className="flex items-center gap-2 text-[#555]">
                    <MapPin size={11} />
                    <span className="font-mono text-[10px] tracking-wide">Bhubaneswar, Odisha</span>
                  </div>
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[#292929]">
                    <div>
                      <div className="font-mono text-[9px] text-[#444] tracking-widest uppercase">Batch</div>
                      <div className="font-grotesk text-sm text-[#F5F5F5] font-medium mt-0.5">
                        {personal.startYear} – {personal.graduationYear}
                      </div>
                    </div>
                    {personal.cgpa && (
                      <div>
                        <div className="font-mono text-[9px] text-[#444] tracking-widest uppercase">CGPA</div>
                        <div className="font-grotesk text-sm text-[#FF3030] font-medium mt-0.5">{personal.cgpa}</div>
                      </div>
                    )}
                    <div className="ml-auto">
                      <span className="badge-in-progress font-mono text-[9px] tracking-widest px-2 py-1 rounded-sm uppercase">
                        Ongoing
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stats grid */}
            <div ref={statsRef} className="grid grid-cols-2 gap-4">
              {personal.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  custom={i}
                  initial="hidden"
                  animate={isInView ? 'show' : 'hidden'}
                  variants={fadeUp}
                  className="bg-[#111111] border border-[#292929] p-5 hover:border-[#FF3030]/40 transition-colors duration-300"
                >
                  <div className="font-sora font-bold text-3xl text-[#F5F5F5] mb-1">
                    <CountUp target={stat.value} started={statsInView} />
                  </div>
                  <div className="font-grotesk text-xs text-[#999] font-medium mb-1">{stat.label}</div>
                  {stat.note && (
                    <div className="font-mono text-[9px] text-[#444] tracking-wide">{stat.note}</div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Personal note */}
            <motion.div
              custom={5}
              initial="hidden"
              animate={isInView ? 'show' : 'hidden'}
              variants={fadeUp}
              className="flex items-center gap-3 p-4 bg-[#111111] border border-[#292929]"
            >
              <Heart size={14} className="text-[#FF3030] flex-shrink-0" />
              <p className="font-mono text-xs text-[#555] leading-relaxed tracking-wide">
                Built with passion for technology and an obsession for building things that work.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px gradient-line opacity-30" />
    </section>
  );
}
