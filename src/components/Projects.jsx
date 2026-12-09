import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight, ChevronDown, ChevronUp, Layers } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { projects } from '../data/projects';
import { personal } from '../data/personal';
import { techColors } from '../data/skills';

function StatusBadge({ status }) {
  const map = {
    completed: { label: 'Completed', cls: 'badge-completed' },
    'in-progress': { label: 'In Progress', cls: 'badge-in-progress' },
    planned: { label: 'Planned', cls: 'badge-planned' },
  };
  const s = map[status] || map.planned;
  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.15em] uppercase px-2.5 py-1 rounded-sm ${s.cls}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      {s.label}
    </span>
  );
}

function TechBadge({ name }) {
  const color = techColors[name] || techColors.default;
  return (
    <span
      className="font-mono text-[10px] tracking-wide px-2 py-1 border border-[#292929] text-[#777] hover:text-[#F5F5F5] hover:border-[#444] transition-colors duration-200"
      title={name}
    >
      {name}
    </span>
  );
}

function ProjectCard({ project, index, featured }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`group bg-[#111111] border border-[#292929] hover:border-[#FF3030]/40 transition-all duration-400 ${
        featured ? 'col-span-1 md:col-span-2 lg:col-span-1' : ''
      }`}
    >
      {/* Project thumbnail */}
      <div className={`relative overflow-hidden bg-[#0d0d0d] border-b border-[#292929] ${featured ? 'h-48 md:h-56' : 'h-44'}`}>
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 border border-[#292929] flex items-center justify-center group-hover:border-[#FF3030]/30 transition-colors duration-300">
              <Layers size={20} className="text-[#333] group-hover:text-[#FF3030]/50 transition-colors duration-300" />
            </div>
          </div>
        )}
        {/* Dark gradient overlay for legibility */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, rgba(8,8,8,0.45) 0%, rgba(8,8,8,0.1) 50%, rgba(8,8,8,0.65) 100%)',
          }}
        />
        {/* Category label */}
        <div className="absolute top-4 left-4 z-10">
          <span className="font-mono text-[9px] tracking-[0.2em] text-[#FF3030] uppercase border border-[#FF3030]/40 px-2 py-1 bg-[#080808]/80 backdrop-blur-sm">
            {project.category}
          </span>
        </div>
        {/* ID */}
        <div className="absolute top-3 right-4 z-10">
          <span className="font-sora font-bold text-3xl text-[#F5F5F5]/20 group-hover:text-[#FF3030]/40 transition-colors">
            {project.id}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            <StatusBadge status={project.status} />
            <h3 className="font-grotesk font-semibold text-[#F5F5F5] mt-3 mb-1 leading-snug text-[0.95rem] group-hover:text-white transition-colors">
              {project.title}
            </h3>
          </div>
        </div>

        <p className="font-inter text-sm text-[#666] leading-relaxed mb-4">{project.description}</p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.slice(0, 5).map((t) => <TechBadge key={t} name={t} />)}
          {project.tech.length > 5 && (
            <span className="font-mono text-[10px] text-[#555] self-center">+{project.tech.length - 5} more</span>
          )}
        </div>

        {/* Expand / collapse features */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mb-5"
            >
              <div className="border-t border-[#292929] pt-4">
                <p className="font-mono text-[10px] tracking-[0.15em] text-[#555] uppercase mb-3">Key Features</p>
                <ul className="space-y-1.5">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 font-inter text-xs text-[#666]">
                      <span className="text-[#FF3030] mt-0.5 flex-shrink-0">▸</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions row */}
        <div className="flex items-center justify-between pt-4 border-t border-[#292929]">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.15em] text-[#555] hover:text-[#FF3030] transition-colors duration-200 uppercase"
          >
            {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            {expanded ? 'Less' : 'Details'}
          </button>

          <div className="flex items-center gap-3">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#555] hover:text-[#F5F5F5] transition-colors duration-200"
                aria-label="GitHub Repository"
              >
                <GithubIcon size={16} />
              </a>
            ) : (
              <span className="text-[#333] cursor-default" title="Repository not yet available">
                <GithubIcon size={16} />
              </span>
            )}
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#555] hover:text-[#F5F5F5] transition-colors duration-200"
                aria-label="Live Demo"
              >
                <ExternalLink size={16} />
              </a>
            ) : null}
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1 font-mono text-[10px] tracking-[0.1em] text-[#FF3030] border border-[#FF3030]/30 px-3 py-1.5 hover:bg-[#FF3030]/10 transition-all duration-200"
            >
              View <ArrowUpRight size={10} />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [filter, setFilter] = useState('all');

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'completed', label: 'Completed' },
    { key: 'planned', label: 'Planned' },
  ];

  const filtered = filter === 'all' ? projects : projects.filter(p => p.status === filter);

  return (
    <section id="projects" className="relative py-24 md:py-32 bg-[#0a0a0a]" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-px gradient-line opacity-20" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-[#FF3030]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="section-label">02 — Projects</span>
              <div className="flex-1 h-px bg-[#292929] max-w-[80px]" />
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-sora font-bold text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-tight text-[#F5F5F5]"
              >
                SELECTED
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="font-sora font-bold text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-tight text-[#FF3030]"
              >
                WORKS.
              </motion.h2>
            </div>
          </motion.div>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex gap-1"
          >
            {filters.map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`font-mono text-[10px] tracking-[0.15em] uppercase px-4 py-2.5 border transition-all duration-200 ${
                  filter === f.key
                    ? 'bg-[#FF3030] border-[#FF3030] text-white'
                    : 'bg-transparent border-[#292929] text-[#555] hover:border-[#FF3030]/40 hover:text-[#999]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Important disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-10 p-4 bg-[#111111] border border-[#292929] flex items-start gap-3"
        >
          <span className="text-[#FF3030] font-mono text-xs flex-shrink-0 mt-0.5">ℹ</span>
          <p className="font-mono text-xs text-[#555] leading-relaxed tracking-wide">
            Project status is clearly marked.{' '}
            <span className="text-[#22c55e]">NetraGuard</span>,{' '}
            <span className="text-[#22c55e]">SmartAttend</span>,{' '}
            <span className="text-[#22c55e]">CookVu</span>,{' '}
            <span className="text-[#22c55e]">JARVIS AI</span>, and{' '}
            <span className="text-[#22c55e]">CampusTwin</span> are completed projects linked to GitHub.
            All other projects are planned concepts and have not yet been built or deployed.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              featured={project.featured && i === 0}
            />
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-14 flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-[#292929]"
        >
          <p className="font-inter text-sm text-[#555] text-center md:text-left">
            More projects coming soon. Each planned project represents a real direction of interest.
          </p>
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-xs py-2.5"
          >
            <GithubIcon size={14} />
            View GitHub
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px gradient-line opacity-20" />
    </section>
  );
}
