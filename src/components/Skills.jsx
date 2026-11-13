import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Brain, Layout, Server, Database, Wrench } from 'lucide-react';
import { skillCategories } from '../data/skills';

const iconMap = { Code2, Brain, Layout, Server, Database, Wrench };

const levelColors = {
  proficient: '#FF3030',
  intermediate: '#F5F5F5',
  learning: '#555555',
};

const levelLabels = {
  proficient: 'Proficient',
  intermediate: 'Intermediate',
  learning: 'Learning',
};

// Tech logos using simple SVG/emoji approach with consistent styling
function SkillIcon({ name }) {
  // Map common tech names to Unicode symbols or abbreviations
  const abbrev = name.length > 6 ? name.substring(0, 2).toUpperCase() : name.substring(0, 3).toUpperCase();
  return (
    <div className="w-8 h-8 bg-[#1a1a1a] border border-[#292929] flex items-center justify-center flex-shrink-0">
      <span className="font-mono text-[9px] text-[#555] font-bold">{abbrev}</span>
    </div>
  );
}

function SkillItem({ skill, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center justify-between gap-3 py-2.5 border-b border-[#1a1a1a] group hover:border-[#292929] transition-colors"
    >
      <div className="flex items-center gap-3">
        <div
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: levelColors[skill.level] || '#555' }}
        />
        <span className="font-grotesk text-sm text-[#999] group-hover:text-[#F5F5F5] transition-colors duration-200">
          {skill.name}
        </span>
      </div>
      <span
        className="font-mono text-[9px] tracking-[0.15em] uppercase flex-shrink-0"
        style={{ color: levelColors[skill.level] || '#555', opacity: 0.8 }}
      >
        {levelLabels[skill.level]}
      </span>
    </motion.div>
  );
}

function CategoryCard({ category, index, inView }) {
  const Icon = iconMap[category.icon] || Code2;
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-[#111111] border border-[#292929] p-6 card-hover"
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-6 pb-5 border-b border-[#1a1a1a]">
        <div className={`w-9 h-9 flex items-center justify-center transition-colors duration-300 ${
          hovered ? 'bg-[#FF3030]/10 border border-[#FF3030]/20' : 'bg-[#1a1a1a] border border-[#292929]'
        }`}>
          <Icon size={16} className={`transition-colors duration-300 ${hovered ? 'text-[#FF3030]' : 'text-[#555]'}`} />
        </div>
        <div>
          <h3 className="font-grotesk font-semibold text-sm text-[#F5F5F5]">{category.label}</h3>
          <span className="font-mono text-[10px] text-[#444]">{category.skills.length} technologies</span>
        </div>
      </div>

      {/* Skills list */}
      <div>
        {category.skills.map((skill, i) => (
          <SkillItem key={skill.name} skill={skill} index={i} inView={inView} />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="relative py-24 md:py-32 bg-[#080808]" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-px gradient-line opacity-20" />
      <div className="absolute bottom-1/3 right-0 w-[350px] h-[350px] bg-[#FF3030]/3 blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="section-label">03 — Skills</span>
            <div className="flex-1 h-px bg-[#292929] max-w-[80px]" />
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-sora font-bold text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-tight text-[#F5F5F5]"
            >
              MY TECH
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-sora font-bold text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-tight text-[#FF3030]"
            >
              STACK.
            </motion.h2>
          </div>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center gap-6 mb-12"
        >
          {Object.entries(levelColors).map(([key, color]) => (
            <div key={key} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
              <span className="font-mono text-[10px] tracking-[0.15em] text-[#555] uppercase">{levelLabels[key]}</span>
            </div>
          ))}
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} inView={inView} />
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-10 font-mono text-xs text-[#444] text-center tracking-wide"
        >
          Skills are actively growing. Only technologies I have genuinely used or studied are listed here.
        </motion.p>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px gradient-line opacity-20" />
    </section>
  );
}
