import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Users, CheckCircle2, Clock } from 'lucide-react';
import { salesExperience } from '../data/experience';

export default function SalesExperience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="sales-experience" className="relative py-24 md:py-32 bg-[#080808]" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-px gradient-line opacity-20" />
      <div className="absolute top-1/3 left-0 w-[350px] h-[350px] bg-[#FF3030]/3 blur-[110px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="section-label">04B — Sales &amp; Operations</span>
            <div className="flex-1 h-px bg-[#292929] max-w-[80px]" />
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-sora font-bold text-[clamp(2.2rem,5.5vw,5rem)] leading-none tracking-tight text-[#F5F5F5]"
            >
              SALES &amp; CLIENT
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-sora font-bold text-[clamp(2.2rem,5.5vw,5rem)] leading-none tracking-tight text-[#FF3030]"
            >
              EXPERIENCE.
            </motion.h2>
          </div>
          <p className="mt-6 font-grotesk text-[1rem] text-[#666] max-w-2xl leading-relaxed">
            Hands-on experience in recruitment, stakeholder mediation, market research, and client-facing operations across corporate and field environments.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {salesExperience.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#111111] border border-[#292929] p-7 card-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#FF3030]/10 border border-[#FF3030]/20 flex items-center justify-center flex-shrink-0">
                      {i === 0 ? (
                        <Briefcase size={18} className="text-[#FF3030]" />
                      ) : (
                        <Users size={18} className="text-[#FF3030]" />
                      )}
                    </div>
                    <div>
                      <span className="font-mono text-[9px] tracking-[0.2em] text-[#FF3030] uppercase block">
                        {item.category}
                      </span>
                      <h3 className="font-grotesk font-semibold text-[#F5F5F5] text-lg leading-snug mt-0.5">
                        {item.role}
                      </h3>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[#999] border border-[#292929] px-2.5 py-1 flex-shrink-0">
                    <Clock size={11} className="text-[#FF3030]" />
                    {item.duration}
                  </span>
                </div>

                <p className="font-grotesk text-sm text-[#F5F5F5]/80 font-medium mb-3">
                  {item.organization}
                </p>

                <p className="font-inter text-sm text-[#666] leading-relaxed mb-5">
                  {item.description}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {item.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 font-inter text-xs text-[#888] leading-relaxed">
                      <CheckCircle2 size={13} className="text-[#FF3030] flex-shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#292929]">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-[10px] tracking-wide border border-[#292929] px-2.5 py-1 text-[#777]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px gradient-line opacity-20" />
    </section>
  );
}
