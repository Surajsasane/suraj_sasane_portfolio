import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Briefcase, Code2, Award, GraduationCap } from 'lucide-react'

function TrailyticsLogo() {
  return (
    <svg width="110" height="22" viewBox="0 0 110 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Trailytics">
      {/* Bar chart icon */}
      <rect x="0"  y="14" width="4" height="7"  rx="1" fill="#e8455a"/>
      <rect x="6"  y="9"  width="4" height="12" rx="1" fill="#e8455a"/>
      <rect x="12" y="4"  width="4" height="17" rx="1" fill="#e8455a"/>
      <rect x="18" y="0"  width="4" height="21" rx="1" fill="#e8455a"/>
      {/* "trailytics" text */}
      <text x="28" y="16" fontFamily="Inter, system-ui, sans-serif" fontSize="14" fontWeight="600" fill="#f0f6fc" letterSpacing="0.3">
        trailytics
      </text>
    </svg>
  )
}

const timeline = [
  {
    type: 'work',
    icon: Briefcase,
    iconColor: 'text-primary-400',
    iconBg: 'bg-primary-500/10 border-primary-500/30',
    period: 'Oct 2024 – Present',
    title: 'Remote Data Analyst',
    organization: 'Trailytics Global Services',
    orgUrl: 'https://www.linkedin.com/company/trailytics/posts/?feedView=all',
    location: 'Remote',
    badge: 'Current',
    description: 'Promoted to Data Analyst after internship based on performance and technical contributions. Working on automation-driven data systems, analytics workflows, and large-scale data processing pipelines.',
    highlights: [
      'Built automation scripts to process and analyze high-volume datasets',
      'Designed data pipelines for cleaning, transformation, and loading of data',
      'Improved database performance with optimized SQL queries and batch processing',
      'Developed data dashboards and performance reports',
      'Automated manual workflows to increase operational efficiency',
      'Collaborated remotely with teams to deliver reliable analytics solutions',
    ],
    tech: ['Python', 'Pandas', 'SQL', 'Automation Scripts', 'Data Processing'],
  },
  {
    type: 'work',
    icon: Code2,
    iconColor: 'text-accent-400',
    iconBg: 'bg-accent-500/10 border-accent-500/30',
    period: 'Mar 2024 – Oct 2024',
    title: 'Remote Data Analyst Intern',
    organization: 'Trailytics Global Services',
    orgUrl: 'https://www.linkedin.com/company/trailytics/posts/?feedView=all',
    location: 'Remote',
    badge: null,
    description: 'Worked remotely as a Data Analyst Intern, focusing on data processing, automation, and performance analysis. Assisted in handling large datasets, building automated workflows, and improving data accuracy for reporting systems.',
    highlights: [
      'Processed and cleaned large datasets using Python and Pandas',
      'Automated repetitive data tasks using Python scripts',
      'Generated analytical reports to support business decision-making',
      'Worked with SQL databases to store and retrieve structured data',
      'Optimized data pipelines for faster processing',
    ],
    tech: ['Python', 'Pandas', 'SQL', 'Data Processing'],
  },
]

const achievements = [
  { icon: '📅', label: '2+ Years', desc: 'Professional experience' },
  { icon: '⚡', label: 'Python Expert', desc: 'Primary tech stack' },
  { icon: '📊', label: 'Data Analyst', desc: 'Current role' },
  { icon: '🚀', label: 'Promoted', desc: 'Intern → Analyst' },
]

export default function Experience() {
  const { ref, inView } = useInView(0.1)

  return (
    <section id="experience" className="relative py-24 md:py-32 bg-dark-700">
      <div className="absolute inset-0 dot-grid opacity-20" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle">My Journey</p>
          <h2 className="section-title">Experience & <span className="gradient-text">Background</span></h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/50 via-accent-500/30 to-transparent md:-translate-x-px" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10 mt-2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: i * 0.2 + 0.3 }}
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${item.iconBg}`}
                  >
                    <item.icon className={`w-5 h-5 ${item.iconColor}`} />
                  </motion.div>
                </div>

                {/* Period label - hidden on mobile */}
                <div className={`hidden md:flex w-1/2 ${i % 2 === 0 ? 'justify-end pr-12' : 'justify-start pl-12'} pt-3`}>
                  <span className="text-sm font-mono text-dark-300 bg-dark-700/50 px-3 py-1 rounded-full border border-dark-400/30">
                    {item.period}
                  </span>
                </div>

                {/* Card */}
                <div className={`ml-14 md:ml-0 w-full md:w-1/2 ${i % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                  {/* Mobile period */}
                  <div className="md:hidden mb-2">
                    <span className="text-xs font-mono text-dark-300 bg-dark-700/50 px-2 py-1 rounded-full border border-dark-400/30">
                      {item.period}
                    </span>
                  </div>
                  <div className="glass-card rounded-xl p-6 border border-dark-400/20 hover:border-primary-500/20 transition-all duration-300 group">
                    <div className="mb-3">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="text-white font-bold text-lg group-hover:text-primary-300 transition-colors">
                          {item.title}
                        </h3>
                        {item.badge && (
                          <span className="px-2 py-0.5 text-xs font-mono rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 flex-wrap mt-1">
                        {item.orgUrl ? (
                          <a
                            href={item.orgUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="opacity-90 hover:opacity-100 transition-opacity duration-200 hover:drop-shadow-[0_0_6px_rgba(232,69,90,0.5)]"
                            title="View on LinkedIn"
                          >
                            <TrailyticsLogo />
                          </a>
                        ) : (
                          <span className="text-primary-400 text-sm font-medium">{item.organization}</span>
                        )}
                        <span className="text-dark-400 text-xs">•</span>
                        <span className="text-dark-300 text-xs">{item.location}</span>
                      </div>
                    </div>
                    <p className="text-dark-300 text-sm leading-relaxed mb-4">{item.description}</p>
                    <ul className="space-y-1.5 mb-4">
                      {item.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm">
                          <span className="text-primary-400 mt-0.5 flex-shrink-0">›</span>
                          <span className="text-dark-300">{h}</span>
                        </li>
                      ))}
                    </ul>
                    {item.tech && (
                      <div className="flex flex-wrap gap-2 pt-3 border-t border-dark-400/20">
                        {item.tech.map((t) => (
                          <span key={t} className="px-2 py-0.5 text-xs font-mono rounded-md bg-dark-700/60 text-dark-300 border border-dark-400/30">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievement badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
        >
          {achievements.map((a, i) => (
            <div
              key={a.label}
              className="glass-card rounded-xl p-5 text-center border border-dark-400/20 hover:border-primary-500/20 transition-all duration-300 group"
            >
              <div className="text-3xl mb-2">{a.icon}</div>
              <div className="text-white font-bold text-lg group-hover:text-primary-300 transition-colors">{a.label}</div>
              <div className="text-dark-300 text-xs mt-1">{a.desc}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
