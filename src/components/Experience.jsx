import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Award, Briefcase, ExternalLink, Calendar, MapPin } from 'lucide-react';
import { education, certifications, experience } from '../data/experience';

function TimelineDot({ color = '#FF3030' }) {
  return (
    <div className="relative flex-shrink-0 mt-1">
      <div className="w-3 h-3 rounded-full border-2 border-[#FF3030] bg-[#080808]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#FF3030]/10 animate-ping" style={{ animationDuration: '3s' }} />
    </div>
  );
}

function EducationCard({ item, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="flex gap-6"
    >
      <div className="flex flex-col items-center">
        <TimelineDot />
        <div className="flex-1 w-px bg-[#292929] mt-2" />
      </div>
      <div className="flex-1 pb-10">
        <div className="bg-[#111111] border border-[#292929] p-6 card-hover">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-9 h-9 bg-[#FF3030]/10 border border-[#FF3030]/20 flex items-center justify-center flex-shrink-0">
              <GraduationCap size={16} className="text-[#FF3030]" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="font-mono text-[9px] tracking-[0.2em] text-[#FF3030] uppercase">Education</span>
                {item.current && (
                  <span className="badge-in-progress font-mono text-[9px] px-2 py-0.5 tracking-wide rounded-sm">Current</span>
                )}
              </div>
              <h3 className="font-grotesk font-semibold text-[#F5F5F5] leading-snug">{item.degree}</h3>
            </div>
          </div>

          <p className="font-grotesk text-sm text-[#999] mb-3">{item.institution}</p>

          <div className="flex flex-wrap gap-4 text-[#555] text-xs mb-4">
            <div className="flex items-center gap-1.5">
              <MapPin size={11} />
              <span className="font-mono tracking-wide">{item.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar size={11} />
              <span className="font-mono tracking-wide">{item.startYear} – {item.endYear}</span>
            </div>
          </div>

          {item.cgpa && (
            <div className="flex items-center gap-2 mb-4">
              <span className="font-mono text-[10px] text-[#555] tracking-widest uppercase">CGPA:</span>
              <span className="font-grotesk font-semibold text-[#FF3030]">{item.cgpa}</span>
            </div>
          )}

          <p className="font-inter text-xs text-[#555] leading-relaxed">{item.description}</p>

          {item.achievements?.length > 0 && (
            <div className="mt-4 pt-4 border-t border-[#292929]">
              <p className="font-mono text-[9px] tracking-[0.2em] text-[#444] uppercase mb-2">Achievements</p>
              <ul className="space-y-1">
                {item.achievements.map((a, i) => (
                  <li key={i} className="flex items-center gap-2 font-inter text-xs text-[#666]">
                    <span className="text-[#FF3030]">▸</span> {a}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ExperienceCard({ item, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="flex gap-6"
    >
      <div className="flex flex-col items-center">
        <TimelineDot />
        <div className="flex-1 w-px bg-[#292929] mt-2" />
      </div>
      <div className="flex-1 pb-10">
        <div className="bg-[#111111] border border-[#292929] p-6 card-hover">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-9 h-9 bg-[#FF3030]/10 border border-[#FF3030]/20 flex items-center justify-center flex-shrink-0">
              <Briefcase size={16} className="text-[#FF3030]" />
            </div>
            <div>
              <span className="font-mono text-[9px] tracking-[0.2em] text-[#FF3030] uppercase">Internship</span>
              <h3 className="font-grotesk font-semibold text-[#F5F5F5]">{item.role}</h3>
              <p className="font-grotesk text-sm text-[#999]">{item.organization}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-[#555] text-xs mb-4">
            {item.location && <div className="flex items-center gap-1.5"><MapPin size={11} /><span className="font-mono">{item.location}</span></div>}
            <div className="flex items-center gap-1.5"><Calendar size={11} /><span className="font-mono">{item.startDate} – {item.endDate}</span></div>
            <span className="font-mono text-[#444]">({item.duration})</span>
          </div>
          <p className="font-inter text-xs text-[#555] leading-relaxed mb-3">{item.description}</p>
          {item.responsibilities?.length > 0 && (
            <ul className="space-y-1 mb-4">
              {item.responsibilities.map((r, i) => (
                <li key={i} className="flex items-start gap-2 font-inter text-xs text-[#666]">
                  <span className="text-[#FF3030] flex-shrink-0 mt-0.5">▸</span> {r}
                </li>
              ))}
            </ul>
          )}
          {item.tech?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#292929]">
              {item.tech.map(t => (
                <span key={t} className="font-mono text-[9px] tracking-wide border border-[#292929] px-2 py-1 text-[#555]">{t}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function CertCard({ cert, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="bg-[#111111] border border-[#292929] p-5 card-hover group"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 bg-[#FF3030]/10 border border-[#FF3030]/20 flex items-center justify-center flex-shrink-0">
          <Award size={14} className="text-[#FF3030]" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-grotesk font-medium text-sm text-[#F5F5F5] mb-1 leading-snug group-hover:text-white transition-colors">
            {cert.name}
          </h4>
          {cert.issuer && <p className="font-mono text-[10px] text-[#555] tracking-wide">{cert.issuer}</p>}
          {cert.year && <p className="font-mono text-[10px] text-[#444] mt-1">{cert.year}</p>}
          {cert.credentialUrl && (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[9px] text-[#FF3030] mt-2 hover:underline"
            >
              Verify <ExternalLink size={9} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const certsRef = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const certsInView = useInView(certsRef, { once: true, margin: '-80px' });

  return (
    <section id="experience" className="relative py-24 md:py-32 bg-[#0a0a0a]" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-px gradient-line opacity-20" />
      <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-[#FF3030]/3 blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="section-label">04 — Journey</span>
            <div className="flex-1 h-px bg-[#292929] max-w-[80px]" />
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-sora font-bold text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-tight text-[#F5F5F5]"
            >
              MY
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-sora font-bold text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-tight text-[#FF3030]"
            >
              JOURNEY.
            </motion.h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16">
          {/* Timeline */}
          <div>
            <h3 className="font-mono text-xs tracking-[0.2em] text-[#555] uppercase mb-8 flex items-center gap-3">
              <span className="text-[#FF3030]">◆</span> Education & Experience
            </h3>

            {education.map((item, i) => (
              <EducationCard key={item.id} item={item} index={i} inView={inView} />
            ))}

            {experience.length > 0 ? (
              experience.map((item, i) => (
                <ExperienceCard key={item.id} item={item} index={i} inView={inView} />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex gap-6"
              >
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full border-2 border-[#333] bg-[#080808]" />
                </div>
                <div className="flex-1 pb-4">
                  <div className="bg-[#0d0d0d] border border-dashed border-[#292929] p-5">
                    <p className="font-mono text-xs text-[#444] tracking-wide">
                      Internship / work experience will appear here when available.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Certifications */}
          <div ref={certsRef}>
            <h3 className="font-mono text-xs tracking-[0.2em] text-[#555] uppercase mb-8 flex items-center gap-3">
              <span className="text-[#FF3030]">◆</span> Certifications
            </h3>

            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <CertCard key={cert.id} cert={cert} index={i} inView={certsInView} />
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={certsInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-6 font-mono text-[10px] text-[#333] tracking-wide"
            >
              Certificates are listed as earned. Issuer details and credential IDs can be added when verified.
            </motion.p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px gradient-line opacity-20" />
    </section>
  );
}
