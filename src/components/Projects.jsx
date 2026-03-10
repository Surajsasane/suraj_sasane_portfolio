import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Github, ExternalLink, ChevronDown, ChevronUp, Zap, Database, Globe, Bot, Video, Users } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'E-commerce Ads Automation System',
    subtitle: 'Intelligent Advertising Optimization Engine',
    icon: Zap,
    iconColor: 'text-yellow-400',
    iconBg: 'bg-yellow-400/10 border-yellow-400/20',
    gradient: 'from-yellow-500/10 to-orange-500/5',
    tags: ['Python', 'Pandas', 'React', 'Rule-based Logic', 'ROAS Optimization'],
    description: 'An intelligent automation system that monitors and optimizes advertising campaigns for e-commerce platforms. Uses rule-based logic to make real-time budget adjustments and performance decisions.',
    features: [
      'Automatic budget adjustments based on performance thresholds',
      'ROAS and CPA based optimization rules',
      'Real-time performance monitoring dashboard built in React',
      'Automated decision engine with configurable rules',
      'Simulated data for Amazon Ads, Flipkart Ads, and Meta Ads',
    ],
    impact: 'Eliminates hours of manual campaign monitoring — decisions run automatically 24/7.',
    github: 'https://github.com/9398151083',
    demo: null,
    featured: true,
  },
  {
    id: 2,
    title: 'Advanced Web Automation Bot',
    subtitle: 'Enterprise-grade Selenium Automation',
    icon: Bot,
    iconColor: 'text-primary-400',
    iconBg: 'bg-primary-400/10 border-primary-400/20',
    gradient: 'from-primary-500/10 to-accent-500/5',
    tags: ['Python', 'Selenium', 'Shadow DOM', 'Automation Testing', 'Data Extraction'],
    description: 'A powerful Selenium automation bot that handles complex web workflows — from login automation to navigating dashboards, handling Shadow DOM elements, downloading reports, and extracting structured data automatically.',
    features: [
      'Dynamic element detection and handling',
      'Login automation with session management',
      'Shadow DOM traversal and interaction',
      'Automated report downloading and parsing',
      'Structured data extraction to CSV/database',
    ],
    impact: 'Automates entire web workflows that previously required manual navigation.',
    github: 'https://github.com/9398151083',
    demo: null,
    featured: true,
  },
  {
    id: 3,
    title: 'Large Dataset Processing Pipeline',
    subtitle: 'High-Performance Data ETL System',
    icon: Database,
    iconColor: 'text-emerald-400',
    iconBg: 'bg-emerald-400/10 border-emerald-400/20',
    gradient: 'from-emerald-500/10 to-teal-500/5',
    tags: ['Python', 'Pandas', 'MySQL', 'SQL', 'Batch Processing'],
    description: 'A high-performance ETL pipeline built with Python and Pandas for cleaning, transforming, and loading large datasets into MySQL databases using optimized batch insert operations.',
    features: [
      'Automated data cleaning and validation',
      'Format conversion and normalization',
      'Optimized batch inserts for high-speed DB loading',
      'Progress tracking and error logging',
      'Configurable transformation rules',
    ],
    impact: 'Processes millions of records with high speed using batch operations.',
    github: 'https://github.com/9398151083',
    demo: null,
    featured: false,
  },
  {
    id: 4,
    title: 'Automated Job Search Workflow',
    subtitle: 'n8n-powered Job Discovery System',
    icon: Globe,
    iconColor: 'text-accent-400',
    iconBg: 'bg-accent-400/10 border-accent-400/20',
    gradient: 'from-accent-500/10 to-primary-500/5',
    tags: ['Python', 'n8n', 'API Integration', 'Workflow Automation'],
    description: 'A fully automated workflow system that collects job listings from multiple sources, processes and filters the data, and schedules automated reports — all without manual intervention.',
    features: [
      'Multi-source job listing collection via APIs',
      'Automated data filtering and deduplication',
      'Scheduled report generation and delivery',
      'n8n workflow orchestration',
      'Custom notification triggers',
    ],
    impact: 'Saves hours of manual job searching with fully automated discovery and reporting.',
    github: 'https://github.com/9398151083',
    demo: null,
    featured: false,
  },
  {
    id: 5,
    title: 'Video Processing Platform',
    subtitle: 'Automated Video Clipping & Branding',
    icon: Video,
    iconColor: 'text-pink-400',
    iconBg: 'bg-pink-400/10 border-pink-400/20',
    gradient: 'from-pink-500/10 to-red-500/5',
    tags: ['React', 'Node.js', 'FFmpeg', 'Automation', 'Video Processing'],
    description: 'A concept platform where users upload videos, select timestamp ranges, and the system automatically generates trimmed clips with custom branding applied — creating copyright-safe social media content.',
    features: [
      'User-driven timestamp selection interface',
      'Automated video trimming and processing',
      'Custom branding overlay automation',
      'Copyright-safe clip generation for social media',
      'Batch processing multiple clips',
    ],
    impact: 'Concept project demonstrating automation in media processing workflows.',
    github: 'https://github.com/9398151083',
    demo: null,
    featured: false,
  },
  {
    id: 6,
    title: 'Employee Knowledge & Task Management System',
    subtitle: 'Internal Operations & Knowledge Hub',
    icon: Users,
    iconColor: 'text-cyan-400',
    iconBg: 'bg-cyan-400/10 border-cyan-400/20',
    gradient: 'from-cyan-500/10 to-blue-500/5',
    tags: ['React', 'Node.js', 'Express', 'SQLite', 'Authentication'],
    description: 'A full-stack web application to centralise employee task knowledge and operational workflows. Features an Excel-like editable dashboard for managing brand info, credentials, automation scripts, and task remarks — with secure login and video guide integration.',
    features: [
      'Excel-like editable dashboard for brands, credentials, DB tables, scripts, and remarks',
      'Secure login authentication system for internal team access control',
      'Integrated video guide links and documentation references per task',
      'Real-time task updates with unlimited dynamic row management',
      'Ensures work continuity when team members are on leave',
    ],
    impact: 'Eliminated knowledge silos — any team member can pick up any task without depending on a specific individual.',
    github: 'https://github.com/9398151083',
    demo: null,
    featured: true,
  },
]

function ProjectCard({ project, index, inView }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="animated-border glass-card rounded-2xl overflow-hidden group hover:shadow-2xl hover:shadow-black/40 transition-all duration-500 hover:bg-dark-card-solid"
    >
      {/* Gradient top accent */}
      <div className={`h-1 w-full bg-gradient-to-r ${project.gradient}`} />

      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0 ${project.iconBg} group-hover:scale-110 transition-transform duration-300`}>
            <project.icon className={`w-6 h-6 ${project.iconColor}`} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-white font-bold text-lg leading-tight">{project.title}</h3>
              {project.featured && (
                <span className="px-2 py-0.5 text-xs font-mono rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
                  Featured
                </span>
              )}
            </div>
            <p className="text-dark-300 text-sm mt-1">{project.subtitle}</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-dark-300 text-sm leading-relaxed mb-5">{project.description}</p>

        {/* Impact badge */}
        <div className="flex items-start gap-2 mb-5 p-3 rounded-lg bg-dark-700/40 border border-dark-400/20">
          <span className="text-green-400 text-sm mt-0.5">✓</span>
          <p className="text-green-400/80 text-sm italic">{project.impact}</p>
        </div>

        {/* Expandable features */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mb-5 space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-widest text-dark-300 mb-3">Key Features</h4>
                {project.features.map((f, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-primary-400 mt-0.5 flex-shrink-0">›</span>
                    <span className="text-dark-300">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-mono rounded-md bg-dark-700/60 text-dark-300 border border-dark-400/30 hover:text-primary-400 hover:border-primary-500/30 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <div className="flex gap-3">
            {project.github && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-700/60 border border-dark-400/40 text-dark-300 hover:text-white hover:border-white/20 text-sm font-medium transition-all duration-300"
              >
                <Github className="w-4 h-4" />
                GitHub
              </motion.a>
            )}
            {project.demo && (
              <motion.a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-500/10 border border-primary-500/30 text-primary-400 hover:bg-primary-500/20 text-sm font-medium transition-all duration-300"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </motion.a>
            )}
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-xs text-dark-300 hover:text-primary-400 transition-colors font-mono"
          >
            {expanded ? (
              <><ChevronUp className="w-4 h-4" /> Less</>
            ) : (
              <><ChevronDown className="w-4 h-4" /> Details</>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { ref, inView } = useInView(0.05)

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800 via-dark-900 to-dark-800" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle">What I've Built</p>
          <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4" />
          <p className="text-dark-300 mt-6 max-w-2xl mx-auto">
            Real-world automation systems built to solve business problems — from ads optimization to data processing pipelines.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              inView={inView}
            />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/9398151083"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Github className="w-5 h-5" />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
