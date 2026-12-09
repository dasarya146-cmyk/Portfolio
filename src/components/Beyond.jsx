import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Lightbulb, Eye, Cpu, Terminal, Sparkles } from 'lucide-react';
import { personal } from '../data/personal';

const experiments = [
  {
    id: 1,
    icon: Eye,
    title: "Computer Vision Exploration",
    description: "Experimenting with facial landmark detection, eye tracking, pose estimation and real-time video processing using OpenCV and MediaPipe.",
    tags: ["OpenCV", "MediaPipe", "Python"],
  },
  {
    id: 2,
    icon: Cpu,
    title: "Machine Learning Research",
    description: "Studying and implementing classic ML algorithms, understanding model training pipelines, and exploring how models learn from data.",
    tags: ["Scikit-learn", "NumPy", "Pandas"],
  },
  {
    id: 3,
    icon: Terminal,
    title: "AI Agent Prototyping",
    description: "Exploring how large language models can be combined with tool-use frameworks to build intelligent, autonomous software agents.",
    tags: ["LLMs", "FastAPI", "Python"],
  },
  {
    id: 4,
    icon: Sparkles,
    title: "Vibe Coding & Rapid Prototyping",
    description: "Leveraging AI-native workflows with Cursor AI, GitHub Copilot, and Google Antigravity to rapidly architect, iterate, and deploy full-stack products from concept to production.",
    tags: ["Vibe Coding", "Cursor AI", "GitHub Copilot", "Next.js"],
  },
];

export default function Beyond() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="beyond" className="relative py-24 md:py-32 bg-[#080808]" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-px gradient-line opacity-20" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-[#FF3030]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="section-label">06 — Beyond</span>
            <div className="flex-1 h-px bg-[#292929] max-w-[80px]" />
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-sora font-bold text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-tight text-[#F5F5F5]"
            >
              BEYOND THE
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-sora font-bold text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-tight text-[#FF3030]"
            >
              CODE.
            </motion.h2>
          </div>
        </motion.div>

        {/* Philosophy quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-16 md:mb-20 max-w-3xl"
        >
          <div className="flex items-start gap-4">
            <Lightbulb size={20} className="text-[#FF3030] flex-shrink-0 mt-1" />
            <p className="font-grotesk text-[clamp(1rem,2vw,1.4rem)] text-[#999] font-light leading-relaxed">
              "{personal.philosophy}"
            </p>
          </div>
        </motion.div>

        {/* Experiments grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {experiments.map((exp, i) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#111111] border border-[#292929] p-6 card-hover group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#1a1a1a] border border-[#292929] flex items-center justify-center flex-shrink-0 group-hover:border-[#FF3030]/30 group-hover:bg-[#FF3030]/5 transition-all duration-300">
                    <Icon size={18} className="text-[#444] group-hover:text-[#FF3030] transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-grotesk font-semibold text-[#F5F5F5] mb-2 group-hover:text-white transition-colors">{exp.title}</h3>
                    <p className="font-inter text-sm text-[#666] leading-relaxed mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map(tag => (
                        <span key={tag} className="font-mono text-[9px] tracking-wide border border-[#292929] px-2 py-1 text-[#555]">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Large editorial statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="relative border border-[#292929] p-10 md:p-16 overflow-hidden"
        >
          {/* Large decorative number */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 font-sora font-bold text-[8rem] md:text-[12rem] text-[#1a1a1a] leading-none select-none pointer-events-none">
            AI
          </div>
          <div className="relative z-10 max-w-2xl">
            <span className="section-label block mb-4">The Goal</span>
            <p className="font-grotesk font-semibold text-[clamp(1.2rem,3vw,2rem)] text-[#F5F5F5] leading-relaxed">
              To engineer intelligent systems that make a genuine difference — not just technically impressive demos, but software that{' '}
              <span className="text-[#FF3030]">solves real problems</span> for real people.
            </p>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px gradient-line opacity-20" />
    </section>
  );
}
