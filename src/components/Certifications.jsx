import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck, Calendar, Hash, Maximize2, X } from 'lucide-react';
import { certifications } from '../data/experience';

const categories = [
  'All',
  'Vibe Coding & AI',
  'AI & Data Science',
  'Engineering & Hardware',
  'Engineering & Security',
  'Programming & Core',
  'Internships',
];

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filtered =
    activeCategory === 'All'
      ? certifications
      : certifications.filter((c) => c.category === activeCategory);

  return (
    <section id="certificates" className="relative py-24 md:py-32 bg-[#0a0a0a]" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-px gradient-line opacity-20" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-[#FF3030]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="section-label">05 — Credentials</span>
              <div className="flex-1 h-px bg-[#292929] max-w-[80px]" />
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-sora font-bold text-[clamp(2.2rem,5.5vw,5rem)] leading-none tracking-tight text-[#F5F5F5]"
              >
                CERTIFICATES &amp;
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="font-sora font-bold text-[clamp(2.2rem,5.5vw,5rem)] leading-none tracking-tight text-[#FF3030]"
              >
                CREDENTIALS.
              </motion.h2>
            </div>
            <p className="mt-5 font-grotesk text-[1rem] text-[#666] max-w-2xl leading-relaxed">
              Verified certifications across Oracle Data Science, Vibe Coding (Cursor AI &amp; GitHub Copilot), Google Cloud Generative AI, NIELIT Drone Engineering, Tata Simulations, and Core Programming. Click any certificate to view full size.
            </p>
          </motion.div>

          {/* Summary badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex items-center gap-4 bg-[#111111] border border-[#292929] px-5 py-4 self-start lg:self-auto"
          >
            <div className="w-10 h-10 bg-[#FF3030]/10 border border-[#FF3030]/20 flex items-center justify-center">
              <ShieldCheck size={18} className="text-[#FF3030]" />
            </div>
            <div>
              <div className="font-sora font-bold text-2xl text-[#F5F5F5] leading-none">
                {certifications.length}
              </div>
              <div className="font-mono text-[10px] text-[#555] tracking-[0.15em] uppercase mt-1">
                Verified Credentials
              </div>
            </div>
          </motion.div>
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-1.5 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-mono text-[10px] tracking-[0.12em] uppercase px-3.5 py-2 border transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-[#FF3030] border-[#FF3030] text-white'
                  : 'bg-transparent border-[#292929] text-[#666] hover:border-[#FF3030]/40 hover:text-[#F5F5F5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((cert, i) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.4), ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#111111] border border-[#292929] card-hover group flex flex-col justify-between overflow-hidden"
            >
              {/* Certificate scan preview if available */}
              {cert.image && (
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="relative w-full h-52 bg-[#0b0b0b] border-b border-[#292929] overflow-hidden cursor-pointer text-left"
                  aria-label={`View full certificate: ${cert.name}`}
                >
                  <img
                    src={cert.image}
                    alt={`${cert.name} certificate`}
                    loading="lazy"
                    className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[#080808]/0 group-hover:bg-[#080808]/35 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.15em] uppercase bg-[#080808]/90 text-[#F5F5F5] border border-[#FF3030] px-3 py-1.5">
                      <Maximize2 size={11} className="text-[#FF3030]" />
                      View Full Size
                    </span>
                  </div>
                </button>
              )}

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="w-8 h-8 bg-[#FF3030]/10 border border-[#FF3030]/20 flex items-center justify-center flex-shrink-0">
                      <Award size={15} className="text-[#FF3030]" />
                    </div>
                    <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-[#FF3030] border border-[#FF3030]/25 px-2 py-0.5 bg-[#FF3030]/5">
                      {cert.category}
                    </span>
                  </div>

                  <h3 className="font-grotesk font-semibold text-[0.95rem] text-[#F5F5F5] leading-snug mb-1.5 group-hover:text-white transition-colors">
                    {cert.name}
                  </h3>

                  <p className="font-grotesk text-xs text-[#999] mb-3">{cert.issuer}</p>
                </div>

                <div className="pt-3 border-t border-[#1e1e1e] space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-[#555]">
                    {cert.year && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={10} className="text-[#FF3030]" />
                        {cert.year}
                      </span>
                    )}
                    {cert.highlight && (
                      <span className="text-[#888]">{cert.highlight}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    {cert.credentialId ? (
                      <span className="inline-flex items-center gap-1 font-mono text-[9px] text-[#444] truncate">
                        <Hash size={9} className="flex-shrink-0" />
                        {cert.credentialId}
                      </span>
                    ) : (
                      <span />
                    )}

                    <div className="flex items-center gap-3 flex-shrink-0">
                      {cert.image && (
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="inline-flex items-center gap-1 font-mono text-[10px] text-[#999] hover:text-[#F5F5F5] transition-colors"
                        >
                          Preview
                        </button>
                      )}
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[10px] text-[#FF3030] hover:underline"
                        >
                          Verify <ExternalLink size={10} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full-size Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#111111] border border-[#292929] p-4 md:p-6"
            >
              <div className="flex items-start justify-between gap-4 mb-4 pb-3 border-b border-[#292929]">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.15em] text-[#FF3030] uppercase">
                    {selectedCert.issuer} {selectedCert.year ? `· ${selectedCert.year}` : ''}
                  </span>
                  <h3 className="font-grotesk font-semibold text-base md:text-lg text-[#F5F5F5] mt-1">
                    {selectedCert.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-2 border border-[#292929] text-[#999] hover:text-[#F5F5F5] hover:border-[#FF3030] transition-colors"
                  aria-label="Close certificate preview"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="bg-[#080808] border border-[#222] max-h-[75vh] overflow-auto flex items-center justify-center p-2">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.name}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>

              {selectedCert.credentialUrl && (
                <div className="mt-4 flex justify-end">
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-xs py-2 px-4"
                  >
                    Verify Credential <ExternalLink size={13} />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 w-full h-px gradient-line opacity-20" />
    </section>
  );
}
