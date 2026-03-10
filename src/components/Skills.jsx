import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const skillCategories = [
  {
    title: 'Programming',
    icon: '💻',
    color: 'primary',
    skills: [
      { name: 'Python', level: 90, icon: '🐍' },
      { name: 'SQL', level: 80, icon: '🗄️' },
      { name: 'JavaScript', level: 55, icon: '⚡' },
    ],
  },
  {
    title: 'Automation',
    icon: '🤖',
    color: 'accent',
    skills: [
      { name: 'Selenium WebDriver', level: 92, icon: '🌐' },
      { name: 'Automation Testing', level: 88, icon: '✅' },
      { name: 'Web Scraping', level: 90, icon: '🕷️' },
      { name: 'Shadow DOM', level: 82, icon: '🔮' },
    ],
  },
  {
    title: 'Data & Processing',
    icon: '📊',
    color: 'green',
    skills: [
      { name: 'Pandas', level: 88, icon: '🐼' },
      { name: 'Data Cleaning', level: 85, icon: '🧹' },
      { name: 'Batch Processing', level: 82, icon: '⚙️' },
      { name: 'Data Transformation', level: 80, icon: '🔄' },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: '🛠️',
    color: 'orange',
    skills: [
      { name: 'MySQL', level: 80, icon: '💾' },
      { name: 'n8n Workflows', level: 78, icon: '🔗' },
      { name: 'Git & GitHub', level: 85, icon: '📦' },
      { name: 'API Integration', level: 80, icon: '🔌' },
    ],
  },
]

const colorMap = {
  primary: {
    bar: 'from-primary-500 to-primary-400',
    border: 'border-primary-500/20',
    badge: 'bg-primary-500/10 text-primary-400',
    glow: 'shadow-primary-500/20',
  },
  accent: {
    bar: 'from-accent-500 to-accent-400',
    border: 'border-accent-500/20',
    badge: 'bg-accent-500/10 text-accent-400',
    glow: 'shadow-accent-500/20',
  },
  green: {
    bar: 'from-emerald-500 to-emerald-400',
    border: 'border-emerald-500/20',
    badge: 'bg-emerald-500/10 text-emerald-400',
    glow: 'shadow-emerald-500/20',
  },
  orange: {
    bar: 'from-orange-500 to-orange-400',
    border: 'border-orange-500/20',
    badge: 'bg-orange-500/10 text-orange-400',
    glow: 'shadow-orange-500/20',
  },
}

function SkillBar({ skill, color, index, animate }) {
  const c = colorMap[color]
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="text-sm">{skill.icon}</span>
          <span className="text-white text-sm font-medium">{skill.name}</span>
        </div>
        <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${c.badge}`}>
          {skill.level}%
        </span>
      </div>
      <div className="h-1.5 bg-dark-600/60 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${c.bar}`}
          initial={{ width: 0 }}
          animate={animate ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

// Tech tag cloud
const allTechs = [
  'Python', 'Selenium', 'Pandas', 'SQL', 'MySQL', 'Automation Testing',
  'Web Scraping', 'Shadow DOM', 'n8n', 'API Integration', 'Git', 'GitHub',
  'React', 'Data Cleaning', 'Batch Processing', 'Rule-based Automation',
  'ROAS Optimization', 'JavaScript', 'Browser Automation', 'Data Pipeline',
]

export default function Skills() {
  const { ref, inView } = useInView(0.1)

  return (
    <section id="skills" className="relative py-24 md:py-32 bg-dark-900">
      <div className="absolute inset-0 dot-grid opacity-20" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle">What I Work With</p>
          <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4" />
          <p className="text-dark-300 mt-6 max-w-xl mx-auto">
            A curated set of technologies I use to build robust automation systems and data pipelines.
          </p>
        </motion.div>

        {/* Skill cards grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {skillCategories.map((cat, catIdx) => {
            const c = colorMap[cat.color]
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: catIdx * 0.1 }}
                className={`glass-card rounded-2xl p-6 border ${c.border} hover:shadow-xl hover:${c.glow} transition-all duration-300`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{cat.icon}</span>
                  <h3 className="text-white font-bold text-lg">{cat.title}</h3>
                </div>
                {cat.skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    color={cat.color}
                    index={i}
                    animate={inView}
                  />
                ))}
              </motion.div>
            )
          })}
        </div>

        {/* Tech tag cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <h3 className="text-dark-300 text-sm font-mono uppercase tracking-widest mb-6">All Technologies</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {allTechs.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.6 + i * 0.03 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-2 rounded-full text-sm font-mono glass-card border border-dark-400/30 text-dark-300 hover:text-primary-400 hover:border-primary-500/30 cursor-default transition-all duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
